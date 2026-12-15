#!/usr/bin/env bash

# Copyright 2026 eBay Inc.
#
# Licensed under the Apache License, Version 2.0 (the "License");
# you may not use this file except in compliance with the License.
# You may obtain a copy of the License at
#
#     http://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing, software
# distributed under the License is distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
# See the License for the specific language governing permissions and
# limitations under the License.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

echo "Generating Other APIs Node.js SDK clients..."
rm -rf src/generated .openapi-ts-work
mkdir -p .openapi-ts-work
trap 'rm -rf .openapi-ts-work' EXIT

echo "Preparing OpenAPI documents for hey-api..."
node --input-type=module -e '
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const sourceDir = "specs/openapi";
const workDir = ".openapi-ts-work";
mkdirSync(workDir, { recursive: true });
const collectRefs = (value, refs) => {
  if (Array.isArray(value)) {
    for (const item of value) collectRefs(item, refs);
    return;
  }
  if (value === null || typeof value !== "object") return;
  if (typeof value.$ref === "string" && value.$ref.startsWith("#/components/schemas/")) {
    refs.add(value.$ref.slice("#/components/schemas/".length));
  }
  for (const item of Object.values(value)) collectRefs(item, refs);
};
const pathHasParam = (pathTemplate, name) => pathTemplate.split("/").includes("{" + name + "}");
for (const fileName of readdirSync(sourceDir)) {
  const source = join(sourceDir, fileName);
  const target = join(workDir, fileName);
  if (!fileName.endsWith(".json")) {
    writeFileSync(target, readFileSync(source));
    continue;
  }
  const document = JSON.parse(readFileSync(source, "utf8"));
  const paths = document.paths && typeof document.paths === "object" ? document.paths : {};
  for (const [pathTemplate, pathItem] of Object.entries(paths)) {
    if (pathItem === null || typeof pathItem !== "object" || Array.isArray(pathItem)) continue;
    for (const operation of Object.values(pathItem)) {
      if (operation === null || typeof operation !== "object" || Array.isArray(operation)) continue;
      if (!Array.isArray(operation.parameters)) continue;
      for (const parameter of operation.parameters) {
        if (parameter === null || typeof parameter !== "object" || Array.isArray(parameter)) continue;
        if (typeof parameter.in === "string") continue;
        if (typeof parameter.name === "string" && pathHasParam(pathTemplate, parameter.name)) {
          parameter.in = "path";
        }
      }
    }
  }
  if (document.components === undefined || document.components === null || typeof document.components !== "object") {
    document.components = {};
  }
  if (document.components.schemas === undefined || document.components.schemas === null || typeof document.components.schemas !== "object") {
    document.components.schemas = {};
  }
  const refs = new Set();
  collectRefs(document, refs);
  for (const name of refs) {
    if (document.components.schemas[name] === undefined) {
      document.components.schemas[name] = { type: "object", description: "Stub for a missing OpenAPI schema." };
    }
  }
  writeFileSync(target, JSON.stringify(document));
}
'

echo "Generating identity API client..."
npx --yes \
  -p @hey-api/openapi-ts@0.99.0 \
  -p typescript@6.0.3 \
  openapi-ts -i .openapi-ts-work/identity.json -o src/generated/identity -c @hey-api/client-fetch

echo "Generating international-shipping API client..."
npx --yes \
  -p @hey-api/openapi-ts@0.99.0 \
  -p typescript@6.0.3 \
  openapi-ts -i .openapi-ts-work/international-shipping.json -o src/generated/international-shipping -c @hey-api/client-fetch

echo "Generating translation API client..."
npx --yes \
  -p @hey-api/openapi-ts@0.99.0 \
  -p typescript@6.0.3 \
  openapi-ts -i .openapi-ts-work/translation.json -o src/generated/translation -c @hey-api/client-fetch

echo "Generating vero-api-v2 API client..."
npx --yes \
  -p @hey-api/openapi-ts@0.99.0 \
  -p typescript@6.0.3 \
  openapi-ts -i .openapi-ts-work/vero-api-v2.json -o src/generated/vero-api-v2 -c @hey-api/client-fetch

echo "Generating typed GraphQL SDK..."
npx --yes \
  -p @graphql-codegen/cli@7.4.1 \
  -p @graphql-codegen/typescript-operations@6.1.6 \
  -p @graphql-codegen/typescript-graphql-request@7.1.0 \
  graphql-codegen --config codegen.yml

echo "Adding .js extensions to generated relative imports..."
# hey-api and graphql-codegen emit extensionless relative specifiers, which NodeNext rejects.
# A specifier naming a directory, such as hey-api's bundled ./client, resolves to its index.
node --input-type=module -e '
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
const pattern = /(from\s+["\x27])(\.{1,2}\/[^"\x27]*?)(?<!\.js)(["\x27])/g;
for (const file of walk("src/generated").filter((name) => name.endsWith(".ts"))) {
  const before = readFileSync(file, "utf8");
  const after = before.replace(pattern, (_, open, specifier, close) => {
    const target = join(dirname(file), specifier);
    const isDirectory = existsSync(target) && statSync(target).isDirectory();
    return open + specifier + (isDirectory ? "/index.js" : ".js") + close;
  });
  if (after !== before) writeFileSync(file, after);
}
'

echo "Adding license headers to generated files..."
HEADER='// Copyright 2026 eBay Inc.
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
'
while IFS= read -r file; do
  if ! grep -q "Licensed under the Apache License, Version 2.0" "$file"; then
    printf '%s\n%s' "$HEADER" "$(cat "$file")" > "$file"
  fi
done < <(find src/generated -name '*.ts')

rm -rf .openapi-ts-work

echo "Code generation complete!"
