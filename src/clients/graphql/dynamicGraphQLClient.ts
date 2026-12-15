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

import { assertTrustedUrl } from "../../configuration/allowedHosts.js";
import type { OtherApisConfiguration } from "../../configuration/otherApisConfiguration.js";
import { RequestOptions } from "../../configuration/requestOptions.js";
import { GraphQLException } from "../../exceptions/graphQLException.js";
import { OtherApisException } from "../../exceptions/otherApisException.js";

/**
 * Executes arbitrary GraphQL documents and returns raw JSON.
 *
 * Escape hatch with no compile-time typing. WARNING — GraphQL injection risk.
 * Never interpolate user-supplied input directly into the query string. Always
 * pass dynamic values via `variables` so the server handles escaping.
 */
export class DynamicGraphQLClient {
  constructor(private readonly config: OtherApisConfiguration) {}

  /**
   * Execute an arbitrary GraphQL query or mutation.
   *
   * WARNING — GraphQL injection risk. Never interpolate user-supplied input
   * directly into `query`. Always pass dynamic values via `variables`.
   */
  async execute(
    query: string,
    variables?: Record<string, unknown>,
    accessToken?: string,
    requestOptions?: RequestOptions
  ): Promise<unknown> {
    const token = accessToken !== undefined ? accessToken : this.config.accessToken;
    if (!token) {
      throw new OtherApisException(
        "No access token. Pass accessToken or set OtherApisConfiguration.accessToken."
      );
    }
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };
    const defaultOptions = this.config.defaultRequestOptions ?? new RequestOptions();
    for (const [name, value] of defaultOptions.getHeaders()) {
      headers[name] = value;
    }
    if (requestOptions) {
      for (const [name, value] of requestOptions.getHeaders()) {
        headers[name] = value;
      }
    }
    const graphqlUrl = this.config.graphQLBaseUrl ?? "https://api.ebay.com/graphql";
    assertTrustedUrl(graphqlUrl, this.config.allowedHosts);
    headers["Authorization"] = `Bearer ${token}`;
    const body = JSON.stringify(variables === undefined ? { query } : { query, variables });
    const response = await fetch(graphqlUrl, { method: "POST", headers, body });
    if (!response.ok) {
      throw new GraphQLException([`HTTP ${response.status}: ${response.statusText}`]);
    }
    const json = (await response.json()) as {
      data?: unknown;
      errors?: { message: string }[];
    };
    if (json.errors && json.errors.length > 0) {
      throw new GraphQLException(json.errors.map((error) => error.message));
    }
    return json.data;
  }
}
