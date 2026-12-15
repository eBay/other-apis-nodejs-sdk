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

import type { OtherApisConfiguration } from "../../configuration/otherApisConfiguration.js";
import { assertTrustedUrl } from "../../configuration/allowedHosts.js";
import { KiotaAuthProvider } from "../../configuration/kiotaAuthProvider.js";
import { RequestOptions } from "../../configuration/requestOptions.js";
import { OtherApisException } from "../../exceptions/otherApisException.js";

function errorStatusCode(error: unknown): number | undefined {
  const pending: unknown[] = [error];
  const seen = new Set<object>();
  while (pending.length > 0) {
    const current = pending.pop();
    if (!current || typeof current !== "object" || seen.has(current)) continue;
    seen.add(current);
    const record = current as Record<string, unknown>;
    for (const key of ["status", "statusCode"]) {
      const value = record[key];
      if (typeof value === "number" && value >= 400 && value <= 599) return value;
    }
    for (const key of ["response", "cause", "error"]) {
      if (record[key]) pending.push(record[key]);
    }
  }
  return undefined;
}

/** What a hey-api call resolves to without `throwOnError`. */
type HeyApiResult<T> = { data?: T; error?: unknown; response?: Response };

/** The first eBay error message in a decoded `{ errors: [{ message }] }` body. */
function ebayErrorMessage(body: unknown): string | undefined {
  if (!body || typeof body !== "object") return undefined;
  const errors = (body as { errors?: unknown }).errors;
  const first: unknown = Array.isArray(errors) ? errors[0] : body;
  const message = first && typeof first === "object" ? (first as { message?: unknown }).message : undefined;
  return typeof message === "string" && message !== "" ? message : undefined;
}

function errorMessage(error: unknown, status: number | undefined): string {
  if (error instanceof Error) return error.message;
  const detail = typeof error === "string" && error !== "" ? error : ebayErrorMessage(error);
  if (status === undefined) return detail ?? "Unknown error";
  return detail === undefined ? `HTTP ${status}` : `HTTP ${status}: ${detail}`;
}

/**
 * Shared plumbing for the typed REST wrappers. The wrappers delegate to the generated
 * hey-api functions, which perform the HTTP. Each wrapper passes the client generated for
 * its API, bound to the right base URL; this base supplies header composition and
 * translation of transport errors into OtherApisException.
 */
export abstract class GeneratedRestClient<TClient> {
  /**
   * When `baseUrl` is given, every request re-checks it against the current `allowedHosts`
   * before attaching the token.
   */
  constructor(
    protected readonly client: TClient,
    private readonly auth: KiotaAuthProvider,
    private readonly config: OtherApisConfiguration,
    private readonly baseUrl?: string
  ) {}

  /**
   * Config defaults, then per-call overrides, then bearer auth. Authorization is applied
   * last so request options cannot override it. The per-call token is an argument; an
   * empty explicit token does not fall through to the configured token.
   */
  protected headers(accessToken?: string, requestOptions?: RequestOptions): Record<string, string> {
    const headers: Record<string, string> = {};
    const defaultOptions = this.config.defaultRequestOptions ?? new RequestOptions();
    for (const [name, value] of defaultOptions.getHeaders()) {
      headers[name] = value;
    }
    if (requestOptions) {
      for (const [name, value] of requestOptions.getHeaders()) {
        headers[name] = value;
      }
    }
    if (this.baseUrl !== undefined) {
      assertTrustedUrl(this.baseUrl, this.config.allowedHosts);
    }
    headers["Authorization"] = `Bearer ${this.auth.getAuthorizationToken(accessToken)}`;
    return headers;
  }

  /**
   * Unwraps `{ data }`. An HTTP error response or a transport failure becomes
   * OtherApisException carrying the HTTP status and the decoded error body. The hey-api call
   * runs without `throwOnError`, because hey-api throws only the error body and drops the status.
   */
  protected async run<T>(op: () => Promise<HeyApiResult<T>>): Promise<T> {
    let result: HeyApiResult<T>;
    try {
      result = await op();
    } catch (error) {
      throw new OtherApisException(
        errorMessage(error, undefined),
        error instanceof Error ? error : undefined,
        errorStatusCode(error)
      );
    }
    if (result.error === undefined) {
      return result.data as T;
    }
    const error = result.error;
    const response = result.response;
    const status =
      response !== undefined && !response.ok ? response.status : errorStatusCode(error);
    throw new OtherApisException(
      errorMessage(error, status),
      error instanceof Error ? error : undefined,
      status,
      error instanceof Error ? undefined : error
    );
  }
}
