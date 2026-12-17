# University Library

Read-only app: Express + TypeScript API (`/server`) and React + TypeScript frontend (`/client`). Requires Node.js 20 or newer.

## Run (two terminals)
    cd server && npm install && npm run dev
    cd client && npm install && npm run dev

Open http://localhost:5173. Dependencies: express, cors, react, react-dom, vite, typescript, tsx.
The API base URL is `VITE_API_URL` (see `client/.env.example`).

## Test (Postman or curl)
| Request | Result |
|---|---|
| GET http://localhost:3000/api/books | 200, 8 books |
| GET http://localhost:3000/api/books/1 | 200, one book |
| GET http://localhost:3000/api/books/99 | 404 |
| GET http://localhost:3000/api/books/abc | 400 |
