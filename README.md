# Chai Corner

A tiny café ordering app, used for practising Git and GitHub.

- `backend/` is a Node.js + Express server with a JSON API.
- `frontend/` is plain HTML, CSS and JavaScript, served by the backend.

## Run it

```
npm install
npm start
```

Then open http://localhost:3000

## API

| Method | Path          | What it does            |
|--------|---------------|-------------------------|
| GET    | /api/menu     | List the menu           |
| GET    | /api/orders   | List orders, newest first |
| POST   | /api/orders   | Place an order: `{ "name": "Asha", "itemId": 1, "quantity": 2 }` |
Tip: run a second copy with PORT=3001 npm start
API: GET /api/specials returns today's special
Round 1: Dev A was here
