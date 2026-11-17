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
import type { KiotaAuthProvider } from "../../configuration/kiotaAuthProvider.js";
import type { RequestOptions } from "../../configuration/requestOptions.js";
import type { OtherApisConfiguration } from "../../configuration/otherApisConfiguration.js";
import {
  createClient as createHeyApiClient,
  createConfig as createHeyApiConfig,
  type Client as HeyApiClient,
} from "../../generated/vero/client/index.js";
import {
  getVeroReasonCode,
  getVeroReasonCodes,
  createVeroReport,
  getVeroReport,
  getVeroReportItems,
  type GetVeroReasonCodeData,
  type GetVeroReasonCodesData,
  type CreateVeroReportData,
  type GetVeroReportData,
  type GetVeroReportItemsData,
} from "../../generated/vero/index.js";

/** Typed vero REST wrapper. One method per operationId over the generated hey-api client. */
export class VeroClient extends GeneratedRestClient<HeyApiClient> {
  constructor(config: OtherApisConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.veroBaseUrl ?? "https://api.ebay.com/commerce/vero/v1";
    super(createHeyApiClient(createHeyApiConfig({ baseUrl })), auth, config);
  }

  async getVeroReasonCode(
    veroReasonCodeId: NonNullable<GetVeroReasonCodeData["path"]>["vero_reason_code_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getVeroReasonCode({
        client: this.client,
        throwOnError: true,
        path: { vero_reason_code_id: veroReasonCodeId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getVeroReasonCodes(
    xEbayCMarketplaceId?: NonNullable<GetVeroReasonCodesData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getVeroReasonCodes({
        client: this.client,
        throwOnError: true,
        headers: { ...this.headers(accessToken, requestOptions), ...(xEbayCMarketplaceId === undefined ? {} : { "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId }) },
      })
    );
  }

  async createVeroReport(
    body: CreateVeroReportData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createVeroReport({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getVeroReport(
    veroReportId: NonNullable<GetVeroReportData["path"]>["vero_report_id"],
    query?: GetVeroReportData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getVeroReport({
        client: this.client,
        throwOnError: true,
        path: { vero_report_id: veroReportId },
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getVeroReportItems(
    query?: GetVeroReportItemsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getVeroReportItems({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }
}
