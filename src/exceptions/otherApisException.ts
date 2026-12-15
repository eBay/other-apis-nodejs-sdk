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

/** Base exception for Other APIs SDK errors. */
export class OtherApisException extends Error {
  public readonly cause?: Error;
  public readonly statusCode?: number;
  /** The decoded body of the HTTP error response: parsed JSON, or text when it is not JSON. */
  public readonly responseBody?: unknown;

  constructor(message: string, cause?: Error, statusCode?: number, responseBody?: unknown) {
    super(message);
    this.name = "OtherApisException";
    this.cause = cause;
    this.statusCode = statusCode;
    this.responseBody = responseBody;
    Object.setPrototypeOf(this, OtherApisException.prototype);
  }
}
