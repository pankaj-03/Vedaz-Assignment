# Vedaz Chat App

Realtime chat application built with a React + TypeScript frontend and an Express + Socket.io + MongoDB backend.

```
chat-app/
├── backend/     # Node, Express, Socket.io, Mongoose
└── frontend/    # React, TypeScript, Tailwind, Vite
```

---

## Project setup

### Prerequisites

- **Node.js** 18+ and npm
- **MongoDB** — local instance **or** a MongoDB Atlas connection string

### 1. Clone / open the project

```bash
cd chat-app
```

### 2. Backend setup

```bash
cd backend
cp .env.example .env
npm install
```

Edit `backend/.env` and set `MONGODB_URI` to your database (local or Atlas).

### 3. Frontend setup

```bash
cd ../frontend
cp .env.example .env
npm install
```

---

## Steps to run the backend

From `chat-app/backend`:

```bash
npm run dev
```

Or for a one-off start:

```bash
npm start
```

The API listens on **http://localhost:5000** by default.

Quick check:

```bash
curl http://localhost:5000/api/health
```

Expected: `{ "success": true, "message": "API is running" }`

### Main API routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/messages` | Fetch message history |
| POST | `/api/messages` | Create a message (`{ username, message }`) and broadcast via Socket.io |

Socket event: **`new_message`** — emitted to all connected clients after a message is saved.

---

## Steps to run the frontend

With the backend already running, from `chat-app/frontend`:

```bash
npm run dev
```

Open **http://localhost:3000**.

1. Enter a username (min. 3 characters) on the login screen.
2. You are taken to the chat room.
3. Messages load from the API; new messages arrive over Socket.io.
4. **Logout** clears the username from `localStorage` and returns to login.

---

## Environment variables required

### Backend (`backend/.env`)

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `PORT` | No | `5000` | HTTP server port |
| `NODE_ENV` | No | `development` | Environment name |
| `MONGODB_URI` | **Yes** | `mongodb://127.0.0.1:27017/vedaz` | MongoDB connection string (local or Atlas) |
| `CLIENT_URL` | No | `http://localhost:3000` | Frontend origin used for CORS / Socket.io |

Example (`backend/.env.example`):

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/vedaz
CLIENT_URL=http://localhost:3000
```

For Atlas, set `MONGODB_URI` to your `mongodb+srv://...` URI.

### Frontend (`frontend/.env`)

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `VITE_API_URL` | No | `http://localhost:5000/api` | Axios base URL for REST calls |
| `VITE_SOCKET_URL` | No | `http://localhost:5000` | Socket.io server URL |

Example (`frontend/.env.example`):

```env
VITE_SOCKET_URL=http://localhost:5000
VITE_API_URL=http://localhost:5000/api
```

---

## Design decisions

### Architecture

- **MVC-style backend** — routes → controllers → services → models. Business logic stays in services; Socket.io handlers reuse the same services as HTTP.
- **Thin entrypoint** — `server.js` only connects MongoDB, creates the HTTP server, attaches Socket.io, and listens. Express app setup lives in `app.js`.
- **Separate Socket module** — connection/disconnect lifecycle and event handlers live under `socket/`, not inside routes.

### Realtime + REST

- **POST `/api/messages`** persists the message and emits `new_message`.
- The frontend also appends from the HTTP response and listens on the socket, **deduplicating by `_id`** so the sender does not see the same message twice.
- On reconnect, history is re-fetched and merged so messages sent while offline are not lost.

### Auth (intentionally minimal)

- **No JWT, sessions, OAuth, or Passport.**
- Dummy “auth” is a **username stored in `localStorage`**.
- React Router protects `/chat`; users without a username are redirected to `/login`.
- Logout removes the username and returns to the login screen.

### Frontend structure

- Axios API layer (`src/api`) kept separate from UI components.
- `useSocket` hook owns connect / disconnect / `new_message` / reconnect handling.
- UI is split into reusable pieces: `Header`, `ChatWindow`, `MessageBubble`, `ChatInput`, `LoginPage`.

### CORS

- In development, both `http://localhost:3000` and `http://127.0.0.1:3000` are allowed so origin mismatches do not break the chat UI.

---

## Assumptions made

1. **MongoDB is available** before starting the backend (local daemon or Atlas). The server exits if the DB connection fails.
2. **Frontend runs on port 3000** and backend on **5000** unless env vars are changed; CORS/`CLIENT_URL` must match the real frontend origin.
3. **Username is trusted client input** for this assignment — there is no password, server-side session, or identity verification.
4. **A single shared chat room** — all clients receive all `new_message` events (no private rooms / channels required).
5. **Modern browsers** with `localStorage` and WebSocket support are used.
6. **Node 18+** is sufficient to run both apps with the provided npm scripts.
7. **Secrets** (Atlas passwords, etc.) belong only in `.env` files, which should not be committed.

---

## Quick start (both apps)

```bash
# Terminal 1 — backend
cd chat-app/backend
cp .env.example .env   # then set MONGODB_URI
npm install
npm run dev

# Terminal 2 — frontend
cd chat-app/frontend
cp .env.example .env
npm install
npm run dev
```

Open http://localhost:3000 and start chatting.
