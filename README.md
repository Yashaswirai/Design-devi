# Design Devi Chatbot

Conversational design assistant powered by Socket.IO and Groq. Frontend: React + Vite + Tailwind. Backend: Express 5 + Socket.IO + Mongoose.

## Features
- Real‑time chat via Socket.IO
- Persistent chat history in MongoDB
- AI responses using Groq (with graceful fallback if API fails)
- One‑click “Clear chat” that wipes local state and server history
- Typed markdown rendering on the frontend

## Tech Stack
- Backend: Node.js, Express, Socket.IO, Mongoose
- Frontend: React, Vite, Tailwind CSS, socket.io‑client

## Monorepo Structure
```
backend/
  server.js
  src/
    app.js
    db/db.js
    models/chat.model.js
    services/ai.service.js
    socket/socket.server.js
frontend/
  vite.config.js
  src/
    hooks/socket.js
    components/chat/*
    Pages/*
```

## Prerequisites
- Node.js 18+
- MongoDB (local or a remote connection string)
- Groq API key (optional; app works with a friendly fallback message if unreachable)

## Backend Setup
1) Create env file (or copy the example):

   - Copy `backend/.env.example` to `backend/.env` and adjust values.

   Available variables:
   - `MONGODB_URI` (required) e.g. `mongodb://localhost:27017/design_devi`
   - `PORT` (default: `3000`)
   - `GROQ_API_KEY` (required for real AI responses)
   - `FRONTEND_ORIGIN` (default: `http://localhost:5173`)

2) Install and run the server:
   ```bash
   cd "backend"
   npm install
   npm run dev
   ```
   The server listens on `PORT` (default 3000).

## Frontend Setup
1) Optional env file to point to your backend:
   - Create `frontend/.env` with:
     - `VITE_SOCKET_URL=http://localhost:3000`
     - `VITE_API_URL=http://localhost:3000`

2) Install and run the app:
   ```bash
   cd "frontend"
   npm install
   npm run dev
   ```
   Open the printed Vite URL (often `http://localhost:5173`).

## How It Works
- Client emits `chatMessage` with the user’s text.
- Server saves the user message (MongoDB), composes a short‑term prompt from history, calls Groq, emits `ai-response` back, then stores the AI message.
- Clear chat: The UI “Clear” button removes local messages and calls `DELETE /api/chat/clear` on the backend.

### Socket Events
- Client → Server: `chatMessage` (string)
- Server → Client: `ai-response` ({ message: string })

### REST API
- `DELETE /api/chat/clear` — clears all chat history in MongoDB. Returns `204 No Content` on success.

## Environment Examples
Backend (`backend/.env`):
```
MONGODB_URI=mongodb://localhost:27017/design_devi
PORT=3000
GROQ_API_KEY=your_groq_key
FRONTEND_ORIGIN=http://localhost:5173
```

Frontend (`frontend/.env`):
```
VITE_SOCKET_URL=http://localhost:3000
VITE_API_URL=http://localhost:3000
```

## Troubleshooting
- MongoDB connection error: ensure MongoDB is running and `MONGODB_URI` is correct.
- CORS/connection issues: verify `FRONTEND_ORIGIN` and `VITE_SOCKET_URL` match your local URLs.
- No AI response: check `GROQ_API_KEY`. If Groq is down or misconfigured, the app returns a friendly fallback message.
- Socket not connecting: the frontend uses both websocket and polling transports; confirm the backend port and that nothing else blocks it.

## Scripts
- Backend
  - `npm run dev` — start with nodemon (`server.js`)
  - `npm start` — start with Node
- Frontend
  - `npm run dev` — Vite dev server
  - `npm run build` — production build
  - `npm run preview` — preview production build

## License
MIT (or your preferred license)
