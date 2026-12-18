// Chai Corner frontend: talks to the backend API with fetch().

const menuList = document.getElementById('menu');
const itemSelect = document.getElementById('item');
const ordersList = document.getElementById('orders');
const form = document.getElementById('order-form');
const message = document.getElementById('message');

function row(left, right) {
  const li = document.createElement('li');
  const a = document.createElement('span');
  const b = document.createElement('strong');
  a.textContent = left;
  b.textContent = right;
  li.append(a, b);
  return li;
}

async function loadMenu() {
  const res = await fetch('/api/menu');
  const menu = await res.json();
  menuList.replaceChildren(...menu.map((m) => row(m.name, '₹' + m.price)));
  itemSelect.replaceChildren(...menu.map((m) => {
    const opt = document.createElement('option');
    opt.value = m.id;
    opt.textContent = `${m.name} (₹${m.price})`;
    return opt;
  }));
}

async function loadOrders() {
  const res = await fetch('/api/orders');
  const orders = await res.json();
  if (!orders.length) {
    ordersList.replaceChildren(row('No orders yet', ''));
    return;
  }
  ordersList.replaceChildren(...orders.map((o) =>
    row(`#${o.id} ${o.name}: ${o.quantity} × ${o.item}`, '₹' + o.total)));
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const res = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: document.getElementById('name').value,
      itemId: itemSelect.value,
      quantity: document.getElementById('quantity').value,
    }),
  });
  const data = await res.json();
  message.textContent = res.ok ? `Order #${data.id} placed. Total ₹${data.total}.` : data.error;
  if (res.ok) {
    form.reset();
    loadOrders();
  }
});

loadMenu();
loadOrders();
