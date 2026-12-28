# Redon Films website, ready-built for GoDaddy

This is the finished site for GoDaddy Node.js Hosting. It has nothing to install or build. The source code is on the `main` branch: make changes there, then rebuild this copy. Don't merge this into `main`.

- `site/` is the built website (`npm run build:static`)
- `server.js` serves it on the port GoDaddy gives
- `chat.js` is the chatbot, bundled from `src/app/api/chat/route.server.ts`. Set `ANTHROPIC_API_KEY` in GoDaddy for AI answers.
