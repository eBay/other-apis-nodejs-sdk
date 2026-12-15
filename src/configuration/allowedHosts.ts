// Copyright 2026 eBay Inc.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

/** Public eBay API hosts accepted by default. */
export const DEFAULT_ALLOWED_HOSTS = [
  "api.ebay.com",
  "api.sandbox.ebay.com",
  "apiz.ebay.com",
  "apiz.sandbox.ebay.com",
  "graphqlapi.sandbox.ebay.com",
];

/** Hosts that may use plain http, for example a local mock server. They must still be allowed hosts. */
export const LOOPBACK_HOSTS: readonly string[] = Object.freeze(["127.0.0.1", "::1", "localhost"]);

/** Lowercases `host` and removes IPv6 brackets. */
function normalizeHost(host: string): string {
  const lower = host.toLowerCase();
  return lower.startsWith("[") && lower.endsWith("]") ? lower.slice(1, -1) : lower;
}

/**
 * Throws unless `url` may receive the access token: its host must be in DEFAULT_ALLOWED_HOSTS or
 * `allowedHosts`, and it must use https, or http on a host from LOOPBACK_HOSTS.
 */
export function assertTrustedUrl(url: string, allowedHosts: readonly string[] = []): void {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch (error) {
    throw new Error(`Invalid URL format: ${url}`, { cause: error });
  }
  const host = normalizeHost(parsed.hostname);
  if (parsed.protocol !== "https:" && !(parsed.protocol === "http:" && LOOPBACK_HOSTS.includes(host))) {
    throw new Error(`URL must use https, or http on a loopback host: ${url}`);
  }
  const trusted = [...DEFAULT_ALLOWED_HOSTS, ...allowedHosts].map(normalizeHost);
  if (!trusted.includes(host)) {
    throw new Error(
      `Host ${host} is not trusted; add it to allowedHosts to send the access token there: ${url}`
    );
  }
}
