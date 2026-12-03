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
