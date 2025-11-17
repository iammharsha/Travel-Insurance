# Travel Insurance Application

Full-stack product composed of a NestJS + TypeORM API (`Backend/`) and a Next.js web client (`Frontend/`). The notes below walk through installing dependencies and running both services locally.

## Prerequisites
- Node.js 20+ (bundled npm 10+) – both workspaces rely on modern Node features.
- Git and a terminal with bash/zsh for running the commands shown below.

> The backend persists data to the SQLite file at `Backend/db/app.db`. The file is created automatically, so you do not need a separate database server.

## 1. Install dependencies

```bash
# from the repository root
cd Backend && npm install
cd ../Frontend && npm install
```

You only need to run the installs again when `package.json` changes.

## 2. Run the NestJS API

```bash
cd Backend
npm run start:dev
# optionally: PORT=3001 npm run start:dev  # change the port to avoid the Next.js default
```

- The server reloads on file changes and listens on `http://localhost:3001` unless you override the `PORT` environment variable.
- Requests are served with permissive CORS settings so the frontend can call it directly.
- The SQLite database lives under `Backend/db/app.db`. Delete the file if you need a clean slate.

## 3. Run the Next.js frontend

```bash
cd Frontend
# point the app to the API you started in the previous step
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000 npm run dev
```

- If you used a custom backend port (for example `3001`), update `NEXT_PUBLIC_API_BASE_URL` to match.
- The app compiles and opens on [http://localhost:3000](http://localhost:3000).
- Any time you restart the dev server, re-export the environment variable (or add it to a `.env.local` file).

## 4. Use the helper start script

Prefer a single command? From the repo root run:

```bash
./start_script.sh
```

- Installs dependencies (if needed) and launches both servers concurrently.
- Defaults: backend on `http://localhost:3001`, frontend on `http://localhost:3000`.
- Override ports or the API URL by prefixing the script call (for example `BACKEND_PORT=4000 FRONTEND_PORT=4001 ./start_script.sh`).

## Optional commands
- `npm run lint` inside either workspace – applies ESLint to that codebase.
- `npm run build` in `Backend/` or `Frontend/` – produces production-ready artifacts (TypeScript compiled API, optimized Next.js output).

With both processes running, you can iterate on backend and frontend code independently while working against the same local data store.
