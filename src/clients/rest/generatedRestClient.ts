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

import { createClient, createConfig, type Client } from "@hey-api/client-fetch";
import type { OtherApisConfiguration } from "../../configuration/otherApisConfiguration.js";
import { KiotaAuthProvider } from "../../configuration/kiotaAuthProvider.js";
import { RequestOptions } from "../../configuration/requestOptions.js";
import { TokenContext } from "../../configuration/tokenContext.js";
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

/**
 * Shared plumbing for the typed REST wrappers. The wrappers delegate to the generated
 * hey-api functions, which perform the HTTP. This base supplies the per-API client bound
 * to the right base URL, header composition, per-call TokenContext scoping, and
 * translation of transport errors into OtherApisException.
 */
export abstract class GeneratedRestClient {
  protected readonly client: Client;

  constructor(
    baseUrl: string,
    private readonly auth: KiotaAuthProvider,
    private readonly config: OtherApisConfiguration
  ) {
    this.client = createClient(createConfig({ baseUrl }));
  }

  /**
   * Config defaults, then per-call overrides, then bearer auth. Authorization is applied
   * last so request options cannot override it. Evaluated inside `run` so the per-call
   * token is in scope.
   */
  protected headers(requestOptions?: RequestOptions): Record<string, string> {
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
    headers["Authorization"] = `Bearer ${this.auth.getAuthorizationToken()}`;
    return headers;
  }

  /** Scopes the per-call token, unwraps `{ data }`, and maps transport errors. */
  protected async run<T>(
    accessToken: string | undefined,
    op: () => Promise<{ data?: T }>
  ): Promise<T> {
    const exec = async (): Promise<T> => {
      try {
        const result = await op();
        return result.data as T;
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : typeof error === "string"
              ? error
              : JSON.stringify(error);
        throw new OtherApisException(
          message,
          error instanceof Error ? error : undefined,
          errorStatusCode(error)
        );
      }
    };
    if (accessToken === undefined) return exec();
    return TokenContext.runWith(accessToken, exec);
  }
}
