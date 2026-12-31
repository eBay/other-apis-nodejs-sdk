# SDK contract regression

A language-neutral runner generates deterministic fixtures from each OpenAPI
spec and, when present, the base GraphQL schema and the SDK's GraphQL
operations. It starts a loopback mock server and runs an SDK adapter that calls
public SDK methods against it. It then checks the requests the SDK sent and the
results it decoded — no production credentials or live eBay calls needed.

## Workflow layout

From the repository root:

```text
.github/
|-- workflows/
|   |-- contract-regression.yml   CI entry point (push, pull request, manual)
|   `-- nodejs-contract.yml       Reusable Node.js job
`-- actions/contract-test/
    `-- action.yml                Node setup, self-tests, runner launch
tools/contract-test/
|-- lib/
|   |-- runner.cjs                Fixtures, mock, and comparison
|   |-- graphql.cjs               GraphQL fixtures
|   `-- test_runner.cjs           Runner tests
`-- adapters/nodejs/
    `-- adapter.mjs               Public Node.js SDK calls
```

> **Key point:** [`contract-regression.yml`](../../.github/workflows/contract-regression.yml)
> calls the reusable [`nodejs-contract.yml`](../../.github/workflows/nodejs-contract.yml),
> which installs and builds the SDK before invoking the shared
> [`action.yml`](../../.github/actions/contract-test/action.yml).

## Execution flow

```mermaid
sequenceDiagram
  participant C as CI action or local CLI
  participant R as Runner and mock
  participant A as Node.js adapter
  participant S as Built SDK (dist)

  C->>R: Run with specs, GraphQL paths, and adapter command
  R->>R: Generate fixtures and start loopback mock
  R->>A: Spawn with case manifest and results path
  loop Cases in order
    A->>S: Invoke public SDK method
    S->>R: HTTP request to mock
    R-->>S: Fixture HTTP response
    S-->>A: Decoded result or exception
  end
  A-->>R: Write results and exit
  R->>R: Compare requests and results against fixtures
  R-->>C: Case summary and exit code
```

1. **Generate cases.** For each REST operation, use the lowest 2xx response;
   `--errors` adds the lowest declared 4xx. Each GraphQL operation yields a
   fixture for each reachable outer union member branch (one if there are no
   such unions), used twice: once through the typed wrapper and once through
   `executeRawUnsafe`.
2. **Serve and record.** The mock selects a fixture by `X-Contract-Case-Id`
   and records the request. Unknown or duplicate IDs receive 500.
3. **Call the SDK.** The adapter records the decoded response, 4xx status, or
   an error for each case.
4. **Compare.** HTTP method, path, declared query/header values, bearer token,
   non-null request body, and non-null expected response fields. Objects may
   have extra fields; arrays must match in length and order.

## Integration

```yaml
jobs:
  contract:
    uses: ./.github/workflows/nodejs-contract.yml
    with:
      include-errors: ${{ inputs.include-errors || false }}
```

The reusable workflow sets up Node.js 24, runs `npm ci` and `npm run build`,
then imports the package entry point (`exports["."].import`, else `main`) from
the built output. Defaults: `spec-directory: specs/openapi`,
`graphql-operations: src/graphql/operations`, and
`graphql-schema: specs/eBay_Graph.graphqls`. When the schema is absent, the
action logs `SKIP GraphQL` and runs REST only.

- **Discovery:** The facade is the unique exported root class whose instance
  holds instances of other exported classes (its REST and GraphQL clients).
  Set `client-class` (locally `CONTRACT_NODEJS_CLIENT_CLASS`) to an export name
  when ambiguous.
- **Configuration:** The adapter builds a default facade, reads every
  configuration key ending in `BaseUrl`, keeps its path, and points it at
  `http://127.0.0.1:<port>`. It adds `127.0.0.1` to `allowedHosts` and sets the
  token property (`token-property`, default `accessToken`) to
  `contract-token`. For unusual paths, set `base-urls`, for example
  `'{"accountV1BaseUrl":"/sell/account/v1"}'`.
- **Binding:** REST cases require the facade property named after the spec
  file (`account-v1.json` → `accountV1`) and call the camelCased
  `operationId` on it. Parameter names are read from the built method. Every
  declared path and header parameter except `Content-Type` and `Accept` must
  bind to a method argument by normalized name, so a wrapper that drops one
  fails. Query parameters go in the `query` bag by spec name; `body`,
  `accessToken`, and `requestOptions` follow. `RequestOptions.addHeader`
  carries only `X-Contract-Case-Id`. Binary bodies are passed as `Blob`;
  multipart bodies as `{ [part]: Blob }`.
- **Transport:** The adapter replaces `fetch` so requests outside the mock
  origin, and redirects, fail instead of leaving the machine.
- **GraphQL:** Typed cases call `graphql.<operation file stem>(variables,
accessToken, requestOptions)` and compare the root field; raw cases call
  `graphql.executeRawUnsafe(query, variables, accessToken, requestOptions)`.
  GraphQL error responses are not exercised.
- **Errors:** With `include-errors`, the adapter reports the `statusCode` and
  `responseBody` of the SDK exception. SDKs generated before `responseBody`
  existed fail error cases with a declared body; keep `include-errors` opt-in.

## Run locally

From the SDK repository root, with Node.js 22+:

```sh
npm ci && npm run build
npm ci --prefix tools/contract-test
node --test tools/contract-test/lib/test_runner.cjs
node tools/contract-test/lib/runner.cjs \
  --spec-directory specs/openapi \
  --graphql-operations src/graphql/operations \
  --graphql-schema specs/eBay_Graph.graphqls \
  -- node tools/contract-test/adapters/nodejs/adapter.mjs
```

Omit the two GraphQL flags when the SDK has no `specs/eBay_Graph.graphqls`.
Add `--errors` before `--spec-directory` to exercise declared 4xx responses.

## Adapter protocol

- **Input (`CONTRACT_CASES`):** Path to `{ "port": 12345, "cases": [...] }`.
- **Output (`CONTRACT_RESULTS`):** Path to a JSON array, one result per case in
  order: `{ "response": ... }`, `{ "status": <4xx>, "response": ... }`, or
  `{ "error": "reason" }`.
- **Adapter contract:** Call the public SDK on `http://127.0.0.1:<port>` using
  bearer `contract-token` and `X-Contract-Case-Id: <id>`. Report the
  SDK-decoded response, never the expected fixture.

## Limits

One required-field success fixture per operation; `--errors` adds its first
4xx. `readOnly`/`writeOnly` fields are skipped. Optional-field combinations,
other statuses, and pagination are not covered. `204` has no body; a bare
`type: object` response is counted but not compared. Binary responses are not
compared. Do not put secrets in contract specs.
