// Chai Corner backend: a small Express server.
// It serves the frontend files and a JSON API under /api.

const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const MENU_FILE = path.join(__dirname, 'data', 'menu.json');
const ORDERS_FILE = path.join(__dirname, 'data', 'orders.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'frontend')));

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return fallback;
  }
}

function writeJson(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

// GET /api/menu -> list of menu items
app.get('/api/menu', (req, res) => {
  res.json(readJson(MENU_FILE, []));
});

// GET /api/orders -> list of orders, newest first
app.get('/api/orders', (req, res) => {
  res.json(readJson(ORDERS_FILE, []).slice().reverse());
});

// POST /api/orders -> place an order
// Body: { "name": "Asha", "itemId": 1, "quantity": 2 }
app.post('/api/orders', (req, res) => {
  const { name, itemId, quantity } = req.body || {};
  const menu = readJson(MENU_FILE, []);
  const item = menu.find((m) => m.id === Number(itemId));
  const qty = Number(quantity) || 1;

  if (!name || !String(name).trim() || !item) {
    return res.status(400).json({ error: 'Please enter your name and pick a menu item.' });
  }
  if (qty < 1 || qty > 20) {
    return res.status(400).json({ error: 'Quantity must be between 1 and 20.' });
  }

  const orders = readJson(ORDERS_FILE, []);
  const order = {
    id: orders.length ? orders[orders.length - 1].id + 1 : 1,
    name: String(name).trim().slice(0, 40),
    item: item.name,
    quantity: qty,
    total: item.price * qty,
    createdAt: new Date().toISOString(),
  };
  orders.push(order);
  writeJson(ORDERS_FILE, orders);
  res.status(201).json(order);
});
// GET /api/specials -> today's special
app.get('/api/specials', (req, res) => {
  res.json({ name: 'Kulhad Chai', price: 40, note: 'Served in a clay cup' });
});
app.listen(PORT, () => {
  console.log(`Chai Corner is running at http://localhost:${PORT}`);
});
