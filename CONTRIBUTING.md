# Contributing

This SDK is maintained by eBay. Changes should keep the public client behavior stable and must not include access tokens, secrets, or confidential data.

## Setup

Node.js 18 or later is required.

```bash
npm ci
```

## Checks

Run these before opening a change:

```bash
npm run lint
npm run typecheck
npm run build
npm test
```

## Generated code

Do not hand-edit generated REST or GraphQL clients. Change the source specification or generator and regenerate instead.

## License

Contributions are licensed under the Apache License, Version 2.0. See [LICENSE](LICENSE).
