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

/**
 * Per-call request options for custom headers. Headers set here override the
 * defaultRequestOptions carried on OtherApisConfiguration.
 */
function hasHeaderControlChar(value: string): boolean {
  return value.includes("\r") || value.includes("\n") || value.includes("\u0000");
}

export class RequestOptions {
  private readonly _headers: Map<string, string> = new Map();

  getHeaders(): Map<string, string> {
    return this._headers;
  }

  addHeader(name: string, value: string): void {
    if (typeof name !== "string" || typeof value !== "string") {
      throw new Error("Header name and value must be strings");
    }
    if (hasHeaderControlChar(name) || hasHeaderControlChar(value)) {
      throw new Error("Header name and value must not contain CR, LF, or null");
    }
    if (name.toLowerCase() === "authorization") {
      throw new Error("Authorization header cannot be overridden");
    }
    this._headers.set(name, value);
  }

  removeHeader(name: string): void {
    this._headers.delete(name);
  }

  clearHeaders(): void {
    this._headers.clear();
  }
}
