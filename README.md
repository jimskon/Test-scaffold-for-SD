# Full-Stack Web App Scaffold

This scaffold includes:

- `client/` React frontend built with Vite
- `server/` Node.js + Express backend
- sample API routes:
  - `/api/hello`
  - `/api/status`
- production setup that runs as a **single Node process** after building the client
- Vite configured to read settings from `server/.env`

## Folder structure

```text
/client
/server
README.md
```

## How the port setup works

The server runs on port `41xx`, where `xx` is the last two digits of the student ID.

Example:
- last two digits = `23`
- server port = `4123`

The template file is:

```text
server/example.env
```

Copy it to `.env` and replace the values.

## First-time setup on the remote Ubuntu server

Server address:

```text
10.192.145.179
```

### 1. Copy the project to the server and unzip it

```bash
unzip fullstack-scaffold-single-process.zip
cd fullstack-scaffold-single-process
```

### 2. Create the environment file

```bash
cd server
cp example.env .env
nano .env
```

Set the values like this for a student whose ID ends in `23`:

```env
PORT=4123
CLIENT_DEV_PORT=5123
```

### 3. Install backend dependencies

```bash
npm install
```

### 4. Install frontend dependencies and build the client

```bash
cd ../client
npm install
npm run build
```

### 5. Start the app as a single process

```bash
cd ../server
npm start
```

The Express server will:
- serve the API routes
- serve the built React app from `client/dist`
- run everything on the single `PORT` value from `server/.env`

If the example above is used, open:

```text
http://10.192.145.179:4123
```

## Optional local development mode

For local development, you can run Vite separately.

### Terminal 1: backend

```bash
cd server
cp example.env .env
# edit .env first
npm install
npm start
```

### Terminal 2: frontend dev server

```bash
cd client
npm install
npm run dev
```

Vite reads `../server/.env` and proxies `/api` to the backend port.

## Sample routes

- `GET /api/hello`
- `GET /api/status`

## Notes for class use

For each student:
- set `PORT=41xx`
- use the student's own last two ID digits for `xx`
- build the client with `npm run build`
- run the final app from the `server/` folder with `npm start`
