// Contract adapter for generated eBay Node.js SDKs. Runs from the SDK repository root after
// `npm ci` and `npm run build`, imports the built package entry point, and calls public SDK
// methods against the runner's loopback mock. See ../../README.md for the protocol.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const TOKEN = 'contract-token';
const IDENTIFIER = /^[A-Za-z_$][\w$]*$/u;

function contractPath(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name}`);
  return value;
}

function keyFor(name) {
  return String(name)
    .replace(/[^a-zA-Z0-9]/gu, '')
    .toLowerCase();
}

// Mirrors the generator's method naming: split on _ and -, fold all-uppercase words.
export function nodeMethodName(name) {
  return name
    .split(/[_-]/u)
    .filter((word) => word.length > 0)
    .map((word, index) => {
      const normalized = word === word.toUpperCase() ? word.toLowerCase() : word;
      const first = index === 0 ? normalized[0].toLowerCase() : normalized[0].toUpperCase();
      return `${first}${normalized.slice(1)}`;
    })
    .join('');
}

export function parameterNames(fn) {
  const source = Function.prototype.toString.call(fn);
  const open = source.indexOf('(');
  const close = source.indexOf(')', open);
  if (open < 0 || close < 0) throw new Error(`Cannot read SDK parameters: ${fn.name}`);
  const names = source
    .slice(open + 1, close)
    .split(',')
    .map((name) => name.trim())
    .filter((name) => name.length > 0);
  for (const name of names) {
    if (!IDENTIFIER.test(name)) {
      throw new Error(`Unsupported SDK parameter declaration in ${fn.name}: ${name}`);
    }
  }
  return names;
}

function isClass(value) {
  return typeof value === 'function' && /^class\b/u.test(Function.prototype.toString.call(value));
}

async function loadSdk() {
  const root = process.cwd();
  const manifest = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
  const exported = manifest.exports?.['.'];
  const entry =
    process.env.CONTRACT_NODEJS_ENTRY ||
    (typeof exported === 'string' ? exported : (exported?.import ?? exported?.default)) ||
    manifest.module ||
    manifest.main;
  if (typeof entry !== 'string' || entry === '') {
    throw new Error('package.json has no entry point; set CONTRACT_NODEJS_ENTRY');
  }
  const resolved = path.resolve(root, entry);
  if (!resolved.startsWith(root + path.sep)) {
    throw new Error(`SDK entry point must be inside the SDK repository: ${entry}`);
  }
  try {
    return await import(pathToFileURL(resolved).href);
  } catch (cause) {
    throw new Error(`Cannot import SDK entry ${entry}; run npm run build first`, { cause });
  }
}

function exportedClasses(module) {
  return Object.entries(module).filter(([, value]) => isClass(value));
}

function instanceOfAny(value, classes) {
  return classes.some(([, type]) => value instanceof type);
}

function discoverFacade(module, tokenProperty) {
  const configured = process.env.CONTRACT_NODEJS_CLIENT_CLASS || '';
  const classes = exportedClasses(module);
  if (configured) {
    const type = module[configured];
    if (!isClass(type)) throw new Error(`SDK client class not exported: ${configured}`);
    return type;
  }
  // The facade is a root class (not a subclass of another export) whose instance holds
  // instances of other exported classes, such as the REST and GraphQL clients.
  const matches = classes.filter(([, type]) => {
    if (type.length > 1) return false;
    if (classes.some(([, other]) => other !== type && type.prototype instanceof other))
      return false;
    let instance;
    try {
      instance = new type({ [tokenProperty]: TOKEN });
    } catch {
      return false;
    }
    return Object.values(instance).some(
      (member) => member !== null && typeof member === 'object' && instanceOfAny(member, classes)
    );
  });
  if (matches.length !== 1) {
    throw new Error(
      `Expected one SDK facade class; found ${JSON.stringify(matches.map(([name]) => name))}; set client-class to disambiguate`
    );
  }
  return matches[0][1];
}

function discoverRequestOptions(module) {
  const configured = process.env.CONTRACT_NODEJS_REQUEST_OPTIONS_CLASS || 'RequestOptions';
  const type = module[configured];
  if (!isClass(type) || typeof type.prototype.addHeader !== 'function') {
    throw new Error(`SDK request options class with addHeader not exported: ${configured}`);
  }
  return type;
}

// Default base URLs come from the configuration the facade passes to its clients.
function defaultBaseUrls(facade) {
  const urls = {};
  const seen = new Set();
  const pending = [facade];
  while (pending.length > 0) {
    const current = pending.pop();
    if (current === null || typeof current !== 'object' || seen.has(current)) continue;
    seen.add(current);
    for (const [name, value] of Object.entries(current)) {
      if (name.endsWith('BaseUrl') && typeof value === 'string') urls[name] = value;
      else if (value !== null && typeof value === 'object' && !(value instanceof Map)) {
        pending.push(value);
      }
    }
  }
  return urls;
}

function mockBaseUrls(defaults, port) {
  const overrides = JSON.parse(process.env.CONTRACT_NODEJS_BASE_URLS || '{}');
  if (overrides === null || typeof overrides !== 'object' || Array.isArray(overrides)) {
    throw new Error(
      'CONTRACT_NODEJS_BASE_URLS must be a JSON object of configuration keys to paths'
    );
  }
  const urls = {};
  for (const name of new Set([...Object.keys(defaults), ...Object.keys(overrides)])) {
    let pathname;
    if (Object.hasOwn(overrides, name)) {
      pathname = overrides[name];
      if (
        typeof pathname !== 'string' ||
        !pathname.startsWith('/') ||
        pathname.startsWith('//') ||
        /[?#]/u.test(pathname)
      ) {
        throw new Error(`Invalid mock base path: ${name}`);
      }
    } else {
      let parsed;
      try {
        parsed = new URL(defaults[name]);
      } catch {
        throw new Error(`Invalid default base URL: ${name}; configure base-urls`);
      }
      if (
        !['http:', 'https:'].includes(parsed.protocol) ||
        parsed.username ||
        parsed.password ||
        parsed.search ||
        parsed.hash
      ) {
        throw new Error(`Invalid default base URL: ${name}; configure base-urls`);
      }
      pathname = parsed.pathname;
    }
    urls[name] = `http://127.0.0.1:${port}${pathname.replace(/\/$/u, '')}`;
  }
  if (Object.keys(urls).length === 0) throw new Error('SDK configuration exposes no base URLs');
  return urls;
}

async function openSdk(port) {
  const module = await loadSdk();
  const tokenProperty = process.env.CONTRACT_NODEJS_TOKEN_PROPERTY || 'accessToken';
  const Facade = discoverFacade(module, tokenProperty);
  const RequestOptions = discoverRequestOptions(module);
  const defaults = defaultBaseUrls(new Facade({ [tokenProperty]: TOKEN }));
  const sdk = new Facade({
    [tokenProperty]: TOKEN,
    allowedHosts: ['127.0.0.1'],
    ...mockBaseUrls(defaults, port)
  });
  return { sdk, RequestOptions };
}

// The facade property is the generator's camelCased API ID, which is the spec file stem.
export function findClient(sdk, surface, methodName) {
  const matches = Object.entries(sdk).filter(
    ([name, client]) =>
      keyFor(name) === keyFor(surface) && client !== null && typeof client === 'object'
  );
  if (matches.length !== 1) {
    throw new Error(
      `Expected one SDK client property for ${surface}; found ${matches.map(([name]) => name).join(', ') || 'none'}`
    );
  }
  const [name, client] = matches[0];
  if (typeof client[methodName] !== 'function') {
    throw new Error(`SDK client ${name} has no method ${methodName}`);
  }
  return client;
}

function requestOptions(RequestOptions, testCase) {
  const options = new RequestOptions();
  options.addHeader('X-Contract-Case-Id', testCase.id);
  return options;
}

// Binary fixtures carry the runner's own encoding; JSON bodies pass through unchanged.
function requestBody(testCase) {
  const body = testCase.body;
  if (testCase.requestMediaType === 'multipart/form-data') {
    return { [body.part]: new Blob([Buffer.from(body.dataBase64, 'base64')]) };
  }
  if (testCase.requestMediaType === 'application/octet-stream') {
    return new Blob([Buffer.from(body.dataBase64, 'base64')], { type: body.mediaType });
  }
  return body;
}

// Every declared path and header parameter must bind to a named SDK argument. Content-Type and
// Accept bind when the wrapper exposes them; otherwise the wrapper sets them itself. Query
// parameters travel in the `query` bag keyed by their spec names.
export function restArguments(method, testCase, RequestOptions) {
  const byKey = new Map();
  const negotiation = new Map();
  const query = {};
  let hasQuery = false;
  for (const parameter of testCase.parameters) {
    if (parameter.in === 'query') {
      hasQuery = true;
      if (parameter.value !== null) query[parameter.name] = parameter.value;
    } else if (['content-type', 'accept'].includes(parameter.name.toLowerCase())) {
      negotiation.set(keyFor(parameter.name), parameter);
    } else {
      byKey.set(keyFor(parameter.name), parameter);
    }
  }
  const names = parameterNames(method);
  const values = names.map((name) => {
    const parameter = byKey.get(keyFor(name));
    if (parameter !== undefined) {
      byKey.delete(keyFor(name));
      return parameter.value;
    }
    if (negotiation.has(keyFor(name))) return negotiation.get(keyFor(name)).value;
    if (name === 'accessToken') return undefined;
    if (name === 'requestOptions') return requestOptions(RequestOptions, testCase);
    if (name === 'body') {
      if (!testCase.hasRequestBody) {
        throw new Error(`SDK parameter not found in OpenAPI request: ${name}`);
      }
      return requestBody(testCase);
    }
    if (name === 'query') {
      if (!hasQuery) throw new Error(`SDK parameter not found in OpenAPI request: ${name}`);
      hasQuery = false;
      return query;
    }
    throw new Error(`SDK parameter not found in OpenAPI request: ${name}`);
  });
  const unmapped = [...byKey.values()];
  if (hasQuery) unmapped.push(...testCase.parameters.filter((p) => p.in === 'query'));
  if (unmapped.length > 0) {
    throw new Error(`Unmapped spec parameters: ${unmapped.map((p) => p.name).join(', ')}`);
  }
  if (!names.includes('requestOptions')) {
    throw new Error(`SDK method has no requestOptions: ${method.name}`);
  }
  return values;
}

async function restResult(sdk, testCase, RequestOptions) {
  const surface = testCase.id.split(':', 1)[0];
  const methodName = nodeMethodName(testCase.operationId);
  const client = findClient(sdk, surface, methodName);
  const method = client[methodName];
  return method.apply(client, restArguments(method, testCase, RequestOptions));
}

// Typed GraphQL methods are named after the operation file, as the generator names them.
async function graphqlResult(sdk, testCase, RequestOptions) {
  const raw = testCase.invocation === 'raw';
  const methodName = raw
    ? 'executeRawUnsafe'
    : nodeMethodName(testCase.documentStem ?? testCase.operationId);
  const client = findClient(sdk, 'graphql', methodName);
  const method = client[methodName];
  const options = requestOptions(RequestOptions, testCase);
  const variables = testCase.body.variables;
  if (raw) return method.call(client, testCase.body.query, variables, undefined, options);
  const values = parameterNames(method).map((name) => {
    if (name === 'variables') return variables;
    if (name === 'accessToken') return undefined;
    if (name === 'requestOptions') return options;
    throw new Error(`Unmapped GraphQL parameter ${name}: ${methodName}`);
  });
  const result = await method.apply(client, values);
  return result?.[testCase.rootField];
}

// Confines every SDK request to the mock origin and forbids redirects, so a wrapper that
// ignores its configured base URL fails instead of reaching a real host.
export function confineFetch(origin) {
  const original = globalThis.fetch;
  globalThis.fetch = (input, init) => {
    const request = new Request(input, { ...init, redirect: 'error' });
    if (new URL(request.url).origin !== origin) {
      return Promise.reject(new Error(`SDK request outside the contract mock: ${request.url}`));
    }
    return original(request);
  };
}

function errorStatus(error) {
  for (const key of ['statusCode', 'status']) {
    if (typeof error?.[key] === 'number') return error[key];
  }
  return undefined;
}

// Reports what the SDK decoded; binary payloads are not compared.
function decoded(value) {
  if (value instanceof Blob || value instanceof ArrayBuffer || ArrayBuffer.isView(value)) {
    return null;
  }
  return value === undefined ? null : value;
}

async function main() {
  const manifest = JSON.parse(readFileSync(contractPath('CONTRACT_CASES'), 'utf8'));
  confineFetch(`http://127.0.0.1:${manifest.port}`);
  const { sdk, RequestOptions } = await openSdk(manifest.port);
  const results = [];
  for (const testCase of manifest.cases) {
    try {
      const response = testCase.invocation
        ? await graphqlResult(sdk, testCase, RequestOptions)
        : await restResult(sdk, testCase, RequestOptions);
      results.push({ response: decoded(response) });
    } catch (error) {
      const status = errorStatus(error);
      if (testCase.status >= 400 && status !== undefined) {
        // The SDK exception carries the status and the decoded error body.
        results.push({ status, response: decoded(error.responseBody) });
      } else {
        results.push({ error: error instanceof Error ? error.message : String(error) });
      }
    }
  }
  writeFileSync(contractPath('CONTRACT_RESULTS'), JSON.stringify(results));
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  await main();
}
