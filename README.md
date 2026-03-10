<p align="center">
  <img src="https://img.shields.io/badge/Minecraft-Icons%20API-8b4513?style=for-the-badge&labelColor=1a1a1a" alt="Minecraft Icons API" />
</p>

<p align="center">
  <strong>🎮 Direct access to Minecraft pixel icons</strong><br>
  <sub>— no keys, no limits, one request → one PNG</sub>
</p>

<p align="center">
  <code>GET /icon/diamond_sword</code> → <code>image/png</code>
</p>

---

## ✨ Why this exists

Most Minecraft icon APIs require signup, API keys, or complex setups. **MinecraftIconsAPI** is a minimalist service: give it an item or block name and get a PNG. Ideal for inventories, wikis, bots, and any UI that needs icons.

---

## 🚀 Quick start

```bash
# Build everything in one command
make build

# Run the backend (icons.zip must be in backend/)
cd backend && go run .

# Landing (in a separate terminal)
cd landing && npm run dev
```

**Docker:**

```bash
# Production (gateway + backend + landing)
docker compose up -d

# Dev mode
docker compose --profile dev up backend-dev landing-dev
```

---

## 📡 API

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/icon/{name}` | Get icon by ID (e.g. `diamond_sword`, `grass_block`) |
| `GET` | `/icons` | List all available icons |
| `GET` | `/icons?search={term}` | Search icons by name or ID |
| `GET` | `/api` | API info (version, icon count) |

**Query params for `/icon/{name}`:**

- `size` — icon size in pixels (`16`–`256`, default `128`)

**Examples:**

```
GET /icon/diamond_sword
GET /icon/diamond_sword?size=64
GET /icons?search=sword
```

---

## 🧱 Texture source

All icons are exported from [**IconExporter**](https://github.com/CyclopsMC/IconExporter) — a Minecraft mod that exports item and block textures to PNG.

### ⚠️ How to update textures

1. **Update in IconExporter** — fetch a new release or build from source, export icons in the required format.
2. **Package into a ZIP** and place `icons.zip` in `backend/`.
3. **Restart the backend** — the server will load the new archive on startup.

> The single source of truth for textures is [IconExporter](https://github.com/CyclopsMC/IconExporter). All updates must be done there, then the resulting zip placed into `backend/`.

---

## 📁 Structure

```
mc-api/
├── backend/       # Go API (icons, search, static assets)
├── landing/       # Next.js landing (catalog + docs)
├── nginx/         # Reverse proxy for production
└── Makefile       # Build
```

---

## 📜 License

MIT
