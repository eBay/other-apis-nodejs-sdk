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
  getActualCosts,
  getAddressPreferences,
  createAddressPreference,
  getAgents,
  getBatteryQualifications,
  cancelBundle,
  createBundle,
  getBundle,
  getBundleLabel,
  createComplaint,
  getConsignPreferences,
  createConsignPreference,
  getCpscProfiles,
  getDropoffSites,
  getHandoverSheet,
  getLabels,
  bulkCancelPackages,
  bulkConfirmPackages,
  bulkDeletePackages,
  cancelPackage,
  clonePackage,
  confirmPackage,
  createPackage,
  getPackage,
  deletePackage,
  getPackagesByLineItemId,
  getServices,
  getTracking,
  type GetActualCostsData,
  type CreateAddressPreferenceData,
  type GetAgentsData,
  type GetBatteryQualificationsData,
  type CancelBundleData,
  type CreateBundleData,
  type GetBundleData,
  type GetBundleLabelData,
  type CreateComplaintData,
  type CreateConsignPreferenceData,
  type GetCpscProfilesData,
  type GetDropoffSitesData,
  type GetHandoverSheetData,
  type GetLabelsData,
  type BulkCancelPackagesData,
  type BulkConfirmPackagesData,
  type BulkDeletePackagesData,
  type CancelPackageData,
  type ClonePackageData,
  type ConfirmPackageData,
  type CreatePackageData,
  type GetPackageData,
  type DeletePackageData,
  type GetPackagesByLineItemIdData,
  type GetServicesData,
  type GetTrackingData,
} from "../../generated/international-shipping/index.js";

/** Typed international-shipping REST wrapper. One method per operationId over the generated hey-api client. */
export class InternationalShippingClient extends GeneratedRestClient {
  constructor(config: OtherApisConfiguration, auth: KiotaAuthProvider) {
    super(config.internationalShippingBaseUrl ?? "https://api.ebay.com/sell/edelivery_international_shipping/v1", auth, config);
  }

  async getActualCosts(
    query?: GetActualCostsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getActualCosts({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(requestOptions),
      })
    );
  }

  async getAddressPreferences(
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getAddressPreferences({
        client: this.client,
        throwOnError: true,
        headers: this.headers(requestOptions),
      })
    );
  }

  async createAddressPreference(
    body: CreateAddressPreferenceData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      createAddressPreference({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getAgents(
    query?: GetAgentsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getAgents({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(requestOptions),
      })
    );
  }

  async getBatteryQualifications(
    query?: GetBatteryQualificationsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getBatteryQualifications({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(requestOptions),
      })
    );
  }

  async cancelBundle(
    bundleId: NonNullable<CancelBundleData["path"]>["bundle_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      cancelBundle({
        client: this.client,
        throwOnError: true,
        path: { bundle_id: bundleId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async createBundle(
    body: CreateBundleData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      createBundle({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getBundle(
    bundleId: NonNullable<GetBundleData["path"]>["bundle_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getBundle({
        client: this.client,
        throwOnError: true,
        path: { bundle_id: bundleId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async getBundleLabel(
    bundleId: NonNullable<GetBundleLabelData["path"]>["bundle_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getBundleLabel({
        client: this.client,
        throwOnError: true,
        path: { bundle_id: bundleId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async createComplaint(
    body: CreateComplaintData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      createComplaint({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getConsignPreferences(
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getConsignPreferences({
        client: this.client,
        throwOnError: true,
        headers: this.headers(requestOptions),
      })
    );
  }

  async createConsignPreference(
    body: CreateConsignPreferenceData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      createConsignPreference({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getCpscProfiles(
    query?: GetCpscProfilesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getCpscProfiles({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(requestOptions),
      })
    );
  }

  async getDropoffSites(
    query?: GetDropoffSitesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getDropoffSites({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(requestOptions),
      })
    );
  }

  async getHandoverSheet(
    query: GetHandoverSheetData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getHandoverSheet({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(requestOptions),
      })
    );
  }

  async getLabels(
    query: GetLabelsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getLabels({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(requestOptions),
      })
    );
  }

  async bulkCancelPackages(
    body: BulkCancelPackagesData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      bulkCancelPackages({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async bulkConfirmPackages(
    body: BulkConfirmPackagesData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      bulkConfirmPackages({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async bulkDeletePackages(
    body: BulkDeletePackagesData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      bulkDeletePackages({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async cancelPackage(
    packageId: NonNullable<CancelPackageData["path"]>["package_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      cancelPackage({
        client: this.client,
        throwOnError: true,
        path: { package_id: packageId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async clonePackage(
    packageId: NonNullable<ClonePackageData["path"]>["package_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      clonePackage({
        client: this.client,
        throwOnError: true,
        path: { package_id: packageId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async confirmPackage(
    packageId: NonNullable<ConfirmPackageData["path"]>["package_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      confirmPackage({
        client: this.client,
        throwOnError: true,
        path: { package_id: packageId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async createPackage(
    body: CreatePackageData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      createPackage({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getPackage(
    packageId: NonNullable<GetPackageData["path"]>["package_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getPackage({
        client: this.client,
        throwOnError: true,
        path: { package_id: packageId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async deletePackage(
    packageId: NonNullable<DeletePackageData["path"]>["package_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      deletePackage({
        client: this.client,
        throwOnError: true,
        path: { package_id: packageId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async getPackagesByLineItemID(
    orderLineItemId: NonNullable<GetPackagesByLineItemIdData["path"]>["order_line_item_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getPackagesByLineItemId({
        client: this.client,
        throwOnError: true,
        path: { order_line_item_id: orderLineItemId },
        headers: this.headers(requestOptions),
      })
    );
  }

  async getServices(
    query?: GetServicesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getServices({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(requestOptions),
      })
    );
  }

  async getTracking(
    query: GetTrackingData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(accessToken, () =>
      getTracking({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(requestOptions),
      })
    );
  }
}
