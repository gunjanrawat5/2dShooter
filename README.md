# 2D Arena - Phaser 3 + TypeScript + Vite

Quick starter for a 1v1 2D arena shooter.

Getting started

1. Install dependencies

```bash
npm install
```

2. Run client dev server

```bash
npm run dev
```

3. Run WebSocket server (in another terminal)

```bash
npm run server
```

Configure WebSocket URL (optional, recommended for multiplayer on different devices)

1. Create `.env` in project root from `.env.example`.

2. Set your server URL:

```bash
VITE_WS_URL=ws://localhost:8081
```

For LAN play on other devices, use the host machine IP, for example:

```bash
VITE_WS_URL=ws://192.168.1.20:8081
```

Then restart `npm run dev` after changing `.env`.
