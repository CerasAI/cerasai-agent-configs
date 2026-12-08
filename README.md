# CerasAI Agent Configs

Ready-to-use configuration templates and an automated validator for connecting popular coding agents to the [CerasAI Inference API](https://docs.cerasai.com/agent-integrations).

---

## English

### Included Templates (`configs/`)
- `claude-code.env.example` — Direct Anthropic Messages API (`https://api.cerasai.cloud`)
- `opencode.json` — OpenCode multi-model provider config
- `cline.providers.json` — Cline OpenAI-compatible provider config
- `kilo-code.json` — Kilo CLI provider config
- `vscode.chatLanguageModels.json` — VS Code built-in Custom Endpoint chat model entry
- `pi.models.json` — Pi CLI provider config
- `codex.litellm.yaml` & `codex.config.toml` — Codex local LiteLLM Responses compatibility adapter

### Active Models
<!-- CERASAI_MODELS_START -->
| Model ID | Maker | Input / 1M | Cached Input / 1M | Output / 1M |
| --- | --- | ---: | ---: | ---: |
| `zai-org/GLM-5.3-Flash` | Z.ai | $0.15 | $0.03 | $0.50 |
| `deepseek-ai/DeepSeek-V4.1-Flash-1017` | DeepSeek | $0.30 | $0.006 | $1.20 |
| `zai-org/GLM-5.3` | Z.ai | $1.40 | $0.26 | $4.40 |
| `deepseek-ai/DeepSeek-V4.1-Flash-1017-Fast` | DeepSeek | $0.33 | $0.0066 | $1.32 |
| `zai-org/GLM-5.3-Fast` | Z.ai | $1.54 | $0.286 | $4.84 |
| `zai-org/GLM-5.3-Flash-Fast` | Z.ai | $0.165 | $0.033 | $0.55 |
| `moonshotai/Kimi-K3.1-Pro` | Moonshot ai | $6.00 | $0.30 | $30.00 |
| `Cerasai/Qwen4-35B-A3B-Uncensored-Q8-GGUF` | Mistral ai | $0.00 | $0.00 | $0.00 |

_Auto-synced from [`GET https://api.cerasai.cloud/v1/models`](https://api.cerasai.cloud/v1/models)._
<!-- CERASAI_MODELS_END -->

### Validate & Test
```bash
npm run validate
npm test
```

> Never commit real `CERASAI_API_KEY` values to source control. Always reference environment variables.

---

## Bahasa Indonesia

Templat konfigurasi siap pakai beserta validator otomatis untuk menghubungkan coding agent populer ke [API Inferensi CerasAI](https://docs.cerasai.com/id/agent-integrations).

### Templat yang Tersedia (`configs/`)
- `claude-code.env.example` — Koneksi langsung Anthropic Messages API (`https://api.cerasai.cloud`)
- `opencode.json`, `cline.providers.json`, `kilo-code.json`, `vscode.chatLanguageModels.json`, `pi.models.json` — Koneksi langsung Chat Completions (`https://api.cerasai.cloud/v1`)
- `codex.litellm.yaml` & `codex.config.toml` — Adaptor kompatibilitas Responses API lokal via LiteLLM untuk Codex

### Validasi & Pengujian
```bash
npm run validate
npm test
```

## License
MIT — see [LICENSE](./LICENSE).
