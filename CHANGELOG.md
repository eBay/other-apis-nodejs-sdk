# ChangeLog

## 0.3.0 (11/10/2026)

- **Security:** upgraded the generated REST clients to `@hey-api/openapi-ts` 0.99.0, which fixes [GHSA-hhx9-57xq-r5rw](https://osv.dev/vulnerability/GHSA-hhx9-57xq-r5rw) (CVE-2026-48819, prototype pollution in `buildClientParams`). The SDK no longer depends on the deprecated `@hey-api/client-fetch` package, which carried the affected code and has no fixed release. Each API now ships its own generated fetch client. The SDK never called the affected function, but dependency scanners flagged the package.
- **Breaking:** `DEFAULT_ALLOWED_HOSTS` now lists only the hosts this SDK's APIs use, plus their sandbox counterparts. Removed: `apim.ebay.com`, `apim.sandbox.ebay.com`. If you point a base URL at one of these hosts, add it to the `allowedHosts` configuration option. Otherwise the client constructor throws `Invalid host`.
- **Breaking:** `GeneratedRestClient` is now generic, and its constructor takes the generated hey-api client instead of a base URL. This only affects code that subclasses it.
- Refreshed the International Shipping OpenAPI spec (updated descriptions, documented error codes). No method signatures changed.

## 0.2.0 (10/20/2026)

- The following clients were added:
  - `IdentityClient`
  - `InternationalShippingClient`
  - `TranslationClient`
  - `VeroApiV2Client`
  - `VeroClient`
- The following members were added to `OtherApisClient`:
  - `identity`
  - `internationalShipping`
  - `OtherApisClient(OtherApisConfiguration | undefined)`
  - `translation`
  - `vero`
  - `veroApiV2`
