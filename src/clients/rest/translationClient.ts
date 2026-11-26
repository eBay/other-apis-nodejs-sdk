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

import { GeneratedRestClient } from "./generatedRestClient.js";
import { assertTrustedUrl } from "../../configuration/allowedHosts.js";
import type { KiotaAuthProvider } from "../../configuration/kiotaAuthProvider.js";
import type { RequestOptions } from "../../configuration/requestOptions.js";
import type { OtherApisConfiguration } from "../../configuration/otherApisConfiguration.js";
import {
  createClient as createHeyApiClient,
  createConfig as createHeyApiConfig,
  type Client as HeyApiClient,
} from "../../generated/translation/client/index.js";
import {
  translate,
  type TranslateData,
} from "../../generated/translation/index.js";

/** Typed translation REST wrapper. One method per operationId over the generated hey-api client. */
export class TranslationClient extends GeneratedRestClient<HeyApiClient> {
  constructor(config: OtherApisConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.translationBaseUrl ?? "https://api.ebay.com/commerce/translation/v1_beta";
    assertTrustedUrl(baseUrl, config.allowedHosts);
    super(createHeyApiClient(createHeyApiConfig({ baseUrl })), auth, config, baseUrl);
  }

  async translate(
    body: TranslateData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      translate({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }
}
