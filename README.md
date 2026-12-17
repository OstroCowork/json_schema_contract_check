# JSON Manifest & Contract Validator (`json_schema_contract_check`)

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](https://www.apache.org/licenses/LICENSE-2.0)
[![Version](https://img.shields.io/badge/Version-v1.0.0-brightgreen.svg)](./CHANGELOG.md)
[![Type](https://img.shields.io/badge/Type-tools-7c3aed.svg)](https://marketplace.ostrojs.com/tools/json_schema_contract_check)
[![Category](https://img.shields.io/badge/Category-validation-f59e0b.svg)](https://marketplace.ostrojs.com/tools/json_schema_contract_check)
[![Marketplace](https://img.shields.io/badge/Marketplace-Ostro%20Cowork-0ea5e9.svg)](https://marketplace.ostrojs.com/tools/json_schema_contract_check)
[![Team](https://img.shields.io/badge/Team-%40OstroCowork%2Ftools-1f2937.svg)](https://github.com/OstroCowork/json_schema_contract_check)

Validates a workspace JSON file for syntax correctness and required top-level fields.

---

## Package Files

| File | Purpose |
| :--- | :--- |
| [`tool.json`](./tool.json) | Canonical tool manifest, JSON parameter schema, permissions, and repository metadata |
| [`handler.js`](./handler.js) | Node.js `execute(args, ctx)` & `getDefinition()` implementation |
| [`CHANGELOG.md`](./CHANGELOG.md) | Release history (`1.0.0` baseline) |
| [`README.md`](./README.md) | Package overview and documentation |

---

## Tool Runtime Specification

- **Extension Type:** `tools` (`validation`)
- **Publisher Tier:** `official_optional` · **Audience:** `agent_callable` · **Removable:** `true`
- **Runner Type:** `script` (`handler.js`)
- **Execution Mode:** `read_only`
- **Permissions:** `fs.workspace`

---

## Parameters Schema

| Name | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `relativePath` | `string` | Yes | Relative path to JSON file (falls back to `package.json` if empty). |
| `requiredKeys` | `string[]` | No | Required top-level keys to verify on the parsed JSON object. |

---

## Behavior (`handler.js`)

1. Resolves `relativePath` relative to `ctx.workspacePath` (or `process.cwd()`).
2. Enforces workspace containment: if the resolved target escapes `root`, returns `{ valid: false, error: 'Path escapes workspace.' }`.
3. Reads and parses the target JSON file via `JSON.parse`.
4. Checks each entry in `requiredKeys` against top-level object keys and returns `{ valid, missingKeys, topLevelKeys }`.

Invoke in chat via `@tools:json_schema_contract_check` or automatic agent tool selection.

---

## Install & Links

- **Ostro Marketplace:** [https://marketplace.ostrojs.com/tools/json_schema_contract_check](https://marketplace.ostrojs.com/tools/json_schema_contract_check)
- **Repository:** [https://github.com/OstroCowork/json_schema_contract_check](https://github.com/OstroCowork/json_schema_contract_check)
- **Issues:** [https://github.com/OstroCowork/json_schema_contract_check/issues](https://github.com/OstroCowork/json_schema_contract_check/issues)

---

Copyright © 2026 Amar Kumar Singh (OstroJS / Ostro Cowork) — Apache-2.0
