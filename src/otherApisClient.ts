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

import { assertTrustedUrl } from "./configuration/allowedHosts.js";
import { IdentityClient, InternationalShippingClient, TranslationClient, VeroApiV2Client } from "./clients/rest/index.js";
import { KiotaAuthProvider } from "./configuration/kiotaAuthProvider.js";
import { RequestOptions } from "./configuration/requestOptions.js";
import type { OtherApisConfiguration } from "./configuration/otherApisConfiguration.js";
import { DynamicGraphQLClient } from "./clients/graphql/dynamicGraphQLClient.js";
import { OtherApisGraphQLClient } from "./clients/graphql/otherApisGraphQLClient.js";

const DEFAULT_CONFIG: Required<OtherApisConfiguration> = {
  accessToken: "",
  allowedHosts: [],
  defaultRequestOptions: new RequestOptions(),
  identityBaseUrl: "https://apiz.ebay.com/commerce/identity/v1",
  internationalShippingBaseUrl: "https://api.ebay.com/sell/edelivery_international_shipping/v1",
  translationBaseUrl: "https://api.ebay.com/commerce/translation/v1_beta",
  veroApiV2BaseUrl: "https://api.ebay.com/commerce/vero/v2",
  graphQLBaseUrl: "https://api.ebay.com/graphql",
};

/** Main facade for the Other APIs SDK. */
export class OtherApisClient {
  readonly identity: IdentityClient;
  readonly internationalShipping: InternationalShippingClient;
  readonly translation: TranslationClient;
  readonly veroApiV2: VeroApiV2Client;
  readonly graphql: OtherApisGraphQLClient;

  constructor(config?: OtherApisConfiguration) {
    const { accessToken: providedToken, ...configWithoutToken } = config ?? {};
    const merged: Required<OtherApisConfiguration> = {
      ...DEFAULT_CONFIG,
      ...configWithoutToken,
    };
    Object.defineProperty(merged, "accessToken", {
      value: providedToken ?? "",
      enumerable: false,
      writable: true,
      configurable: true,
    });
    Object.defineProperty(merged, "toJSON", {
      enumerable: false,
      value: () => {
        const safe: Record<string, unknown> = {};
        for (const key of Object.keys(merged)) {
          if (key !== "accessToken") {
            safe[key] = merged[key as keyof typeof merged];
          }
        }
        return safe;
      },
    });
    assertTrustedUrl(merged.identityBaseUrl, merged.allowedHosts);
    assertTrustedUrl(merged.internationalShippingBaseUrl, merged.allowedHosts);
    assertTrustedUrl(merged.translationBaseUrl, merged.allowedHosts);
    assertTrustedUrl(merged.veroApiV2BaseUrl, merged.allowedHosts);
    assertTrustedUrl(merged.graphQLBaseUrl, merged.allowedHosts);
    const auth = new KiotaAuthProvider(merged);
    this.identity = new IdentityClient(merged, auth);
    this.internationalShipping = new InternationalShippingClient(merged, auth);
    this.translation = new TranslationClient(merged, auth);
    this.veroApiV2 = new VeroApiV2Client(merged, auth);
    this.graphql = new OtherApisGraphQLClient(new DynamicGraphQLClient(merged), merged);
  }
}
