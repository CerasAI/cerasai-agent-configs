import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ACTIVE_MODELS = new Set([
  "zai-org/GLM-5.3-Flash",
  "deepseek-ai/DeepSeek-V4.1-Flash-1017",
  "zai-org/GLM-5.3",
  "deepseek-ai/DeepSeek-V4.1-Flash-1017-Fast",
  "zai-org/GLM-5.3-Fast",
  "zai-org/GLM-5.3-Flash-Fast",
  "moonshotai/Kimi-K3.1-Pro",
]);

const SECRET_PATTERN = /\bsk-ceras-[A-Za-z0-9_-]{12,}\b/;
const TIER_SUFFIX_PATTERN = /:(fast|ultra|batch)\b/i;

export function validateConfigDirectory(configsDir) {
  const entries = fs.readdirSync(configsDir, { withFileTypes: true }).filter(e => e.isFile());
  const errors = [];
  const checkedFiles = [];

  for (const entry of entries) {
    const fullPath = path.join(configsDir, entry.name);
    const content = fs.readFileSync(fullPath, "utf8");
    checkedFiles.push(entry.name);

    if (SECRET_PATTERN.test(content)) {
      errors.push(`${entry.name}: contains a live-looking sk-ceras-* secret`);
    }
    if (TIER_SUFFIX_PATTERN.test(content)) {
      errors.push(`${entry.name}: contains deprecated serving mode suffix (:fast/:ultra/:batch)`);
    }

    if (entry.name.endsWith(".json")) {
      try {
        const parsed = JSON.parse(content);
        const text = JSON.stringify(parsed);
        if (!text.includes("https://api.cerasai.cloud")) {
          errors.push(`${entry.name}: missing https://api.cerasai.cloud endpoint`);
        }
        for (const modelId of extractModelIds(parsed)) {
          if (!ACTIVE_MODELS.has(modelId)) {
            errors.push(`${entry.name}: unknown model ID '${modelId}'`);
          }
        }
      } catch (err) {
        errors.push(`${entry.name}: invalid JSON (${err.message})`);
      }
    } else if (entry.name.endsWith(".yaml") || entry.name.endsWith(".yml")) {
      if (!content.includes("https://api.cerasai.cloud/v1")) {
        errors.push(`${entry.name}: missing https://api.cerasai.cloud/v1 api_base`);
      }
      const yamlModels = [...content.matchAll(/^\s*model:\s*["']?(?:openai\/)?([^"'\s]+)["']?/gm)].map(m => m[1]);
      if (yamlModels.length === 0) {
        errors.push(`${entry.name}: no model entries found`);
      }
      for (const modelId of yamlModels) {
        if (!ACTIVE_MODELS.has(modelId)) {
          errors.push(`${entry.name}: unknown model ID '${modelId}'`);
        }
      }
    } else if (entry.name.endsWith(".env.example")) {
      if (!content.includes("https://api.cerasai.cloud")) {
        errors.push(`${entry.name}: missing https://api.cerasai.cloud base URL`);
      }
      const envModels = [...content.matchAll(/^export\s+ANTHROPIC_(?:MODEL|DEFAULT_HAIKU_MODEL)=["']?([^"'\s]+)["']?/gm)].map(m => m[1]);
      for (const modelId of envModels) {
        if (!ACTIVE_MODELS.has(modelId)) {
          errors.push(`${entry.name}: unknown model ID '${modelId}'`);
        }
      }
    } else if (entry.name.endsWith(".toml")) {
      if (!content.includes("base_url =") || !content.includes('wire_api = "responses"')) {
        errors.push(`${entry.name}: missing required Codex base_url or wire_api setting`);
      }
    }
  }

  return { ok: errors.length === 0, checkedFiles, errors };
}

function extractModelIds(node, found = new Set()) {
  if (typeof node === "string") {
    const cleaned = node.replace(/^cerasai\//, "");
    if (cleaned.includes("/") && !cleaned.startsWith("http") && !cleaned.startsWith("@")) {
      found.add(cleaned);
    }
    return found;
  }
  if (Array.isArray(node)) {
    for (const item of node) extractModelIds(item, found);
    return found;
  }
  if (node && typeof node === "object") {
    for (const [k, v] of Object.entries(node)) {
      if (k === "models" && v && typeof v === "object" && !Array.isArray(v)) {
        for (const modelKey of Object.keys(v)) found.add(modelKey);
      }
      if (k === "id" || k === "model") extractModelIds(v, found);
      else if (typeof v === "object") extractModelIds(v, found);
    }
  }
  return found;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "configs");
  const result = validateConfigDirectory(dir);
  if (!result.ok) {
    console.error("Validation failed:\n" + result.errors.map(e => `- ${e}`).join("\n"));
    process.exit(1);
  }
  console.log(`Validated ${result.checkedFiles.length} agent configuration files successfully.`);
}
