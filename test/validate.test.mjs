import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { ACTIVE_MODELS, validateConfigDirectory } from "../src/validate.mjs";

const configsDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "configs");

test("all bundled agent configs pass validation", () => {
  const result = validateConfigDirectory(configsDir);
  assert.equal(result.ok, true, result.errors.join("\n"));
  assert.ok(result.checkedFiles.length >= 8);
});

test("all active CerasAI models are represented across templates", () => {
  const combined = fs
    .readdirSync(configsDir)
    .map(file => fs.readFileSync(path.join(configsDir, file), "utf8"))
    .join("\n");
  for (const modelId of ACTIVE_MODELS) {
    assert.ok(combined.includes(modelId), `Missing model ${modelId} across templates`);
  }
  assert.doesNotMatch(combined, /Qwen|Nemotron/i, "Retired models must not appear in templates");
});

test("validator rejects hardcoded secrets and invalid model IDs", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cerasai-cfg-test-"));
  try {
    fs.writeFileSync(
      path.join(tmpDir, "bad.json"),
      JSON.stringify({
        baseURL: "https://api.cerasai.cloud/v1",
        apiKey: "sk-ceras-1234567890abcdef",
        model: "vendor/non-existent:fast",
      }),
    );
    const result = validateConfigDirectory(tmpDir);
    assert.equal(result.ok, false);
    assert.ok(result.errors.some(e => e.includes("secret")));
    assert.ok(result.errors.some(e => e.includes("deprecated serving mode suffix")));
    assert.ok(result.errors.some(e => e.includes("unknown model ID")));

    fs.writeFileSync(
      path.join(tmpDir, "bad.yaml"),
      "model_list:\n  - model_name: test\n    litellm_params:\n      model: openai/unknown/Bad-Model\n      api_base: https://example.com/v1\n",
    );
    fs.writeFileSync(
      path.join(tmpDir, "bad.env.example"),
      'export ANTHROPIC_BASE_URL="https://example.com"\nexport ANTHROPIC_MODEL="unknown/Bad-Model"\n',
    );
    const nonJson = validateConfigDirectory(tmpDir);
    assert.equal(nonJson.ok, false);
    assert.ok(nonJson.errors.some(e => e.includes("bad.yaml: missing https://api.cerasai.cloud/v1")));
    assert.ok(nonJson.errors.some(e => e.includes("bad.yaml: unknown model ID 'unknown/Bad-Model'")));
    assert.ok(nonJson.errors.some(e => e.includes("bad.env.example: unknown model ID 'unknown/Bad-Model'")));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
