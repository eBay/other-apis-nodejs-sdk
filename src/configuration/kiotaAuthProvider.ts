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

import { DEFAULT_ALLOWED_HOSTS } from "./allowedHosts.js";
import type { OtherApisConfiguration } from "./otherApisConfiguration.js";

/**
 * Resolves the bearer token for a call.
 * An explicit per-call token wins. Otherwise the configured token is used.
 * An empty explicit token does not fall through to the configured token.
 */
export class KiotaAuthProvider {
  constructor(private readonly config: OtherApisConfiguration) {}

  getAuthorizationToken(accessToken?: string): string {
    const token = accessToken !== undefined ? accessToken : this.config.accessToken;
    if (!token) {
      throw new Error(
        "No access token. Pass accessToken per-call or set OtherApisConfiguration.accessToken."
      );
    }
    return token;
  }

  getAllowedHosts(): Set<string> {
    return new Set<string>([...DEFAULT_ALLOWED_HOSTS, ...(this.config.allowedHosts ?? [])]);
  }
}
