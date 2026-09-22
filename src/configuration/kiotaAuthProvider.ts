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

import type { OtherApisConfiguration } from "./otherApisConfiguration.js";
import { TokenContext } from "./tokenContext.js";

const ALLOWED_HOSTS = ["api.ebay.com", "api.sandbox.ebay.com", "apim.ebay.com", "apim.sandbox.ebay.com", "apiz.ebay.com", "apiz.sandbox.ebay.com", "graphqlapi.sandbox.ebay.com"];

/**
 * Bridges TokenContext and config.accessToken into a bearer-token provider.
 * The per-call token from TokenContext wins; config.accessToken is the fallback.
 */
export class KiotaAuthProvider {
  constructor(private readonly config: OtherApisConfiguration) {}

  getAuthorizationToken(): string {
    const token = TokenContext.get() ?? this.config.accessToken;
    if (!token) {
      throw new Error(
        "No access token. Pass accessToken per-call or set OtherApisConfiguration.accessToken."
      );
    }
    return token;
  }

  getAllowedHosts(): Set<string> {
    return new Set<string>([...ALLOWED_HOSTS, ...(this.config.allowedHosts ?? [])]);
  }
}
