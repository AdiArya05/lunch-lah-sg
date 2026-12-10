const byId = (id) => document.getElementById(id);
const text = (id, value) => { byId(id).textContent = value; };

function storedOrders() {
  try {
    const list = JSON.parse(localStorage.getItem('order-list-lah-items') || '[]');
    return Array.isArray(list) ? list.filter((item) => item && typeof item.name === 'string') : [];
  } catch {
    return [];
  }
}

let orders = storedOrders();
function saveOrders() {
  try {
    localStorage.setItem('order-list-lah-items', JSON.stringify(orders));
  } catch {
    // The checklist still works in this tab while storage is unavailable.
  }
}

function renderOrders() {
  const list = byId('orders');
  list.replaceChildren();
  for (const item of orders) {
    const li = document.createElement('li');
    const label = document.createElement('label');
    const check = document.createElement('input');
    const name = document.createElement('span');
    const remove = document.createElement('button');
    check.type = 'checkbox';
    check.checked = Boolean(item.done);
    check.addEventListener('change', () => {
      item.done = check.checked;
      saveOrders();
    });
    name.textContent = item.name;
    remove.type = 'button';
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', 'Remove ' + item.name);
    remove.addEventListener('click', () => {
      orders = orders.filter((entry) => entry !== item);
      saveOrders();
      renderOrders();
    });
    label.append(check, name);
    li.append(label, remove);
    list.append(li);
  }
}
byId('checklist').addEventListener('submit', (event) => {
  event.preventDefault();
  const field = event.currentTarget.elements.namedItem('item');
  const name = field.value.trim();
  if (!name) return;
  orders.push({ name, done: false });
  saveOrders();
  renderOrders();
  field.value = '';
  field.focus();
});
renderOrders();
