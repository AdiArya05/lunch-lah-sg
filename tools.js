const byId = (id) => document.getElementById(id);
const text = (id, value) => { byId(id).textContent = value; };

const menu = ['Chicken rice', 'Laksa', 'Nasi lemak', 'Roti prata', 'Char kway teow', 'Fishball noodles'];
let previousDish = '';
byId('spin').addEventListener('click', () => {
  const options = menu.filter((dish) => dish !== previousDish);
  previousDish = options[Math.floor(Math.random() * options.length)];
  text('dish', previousDish);
});

const currency = new Intl.NumberFormat('en-SG', { style: 'currency', currency: 'SGD' });
function splitBill() {
  const bill = byId('bill');
  const people = byId('people');
  if (!bill.validity.valid || !people.validity.valid || !bill.value || !people.value) {
    text('split', 'Enter a valid bill and number of people.');
    return;
  }
  const cents = Math.round(bill.valueAsNumber * 100);
  const count = people.valueAsNumber;
  const share = Math.floor(cents / count);
  const remainder = cents % count;
  const low = currency.format(share / 100);
  const high = currency.format((share + 1) / 100);
  text('split', remainder ? `${remainder} pay ${high} and ${count - remainder} pay ${low}.` : `${low} each`);
}
for (const id of ['bill', 'people']) byId(id).addEventListener('input', splitBill);
splitBill();

let deadline = 0;
let interval = 0;
function renderTimer() {
  const input = byId('minutes');
  const remaining = deadline
    ? Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
    : Math.max(0, (input.valueAsNumber || 0) * 60);
  const minutes = Math.floor(remaining / 60);
  text('timer', `${minutes}:${String(Math.floor(remaining % 60)).padStart(2, '0')}`);
  if (deadline && remaining === 0) {
    clearInterval(interval);
    text('timer-status', 'Time’s up.');
  }
}
byId('start').addEventListener('click', () => {
  const input = byId('minutes');
  if (!input.value || !input.reportValidity()) return;
  clearInterval(interval);
  deadline = Date.now() + input.valueAsNumber * 60000;
  text('timer-status', 'Timer running.');
  renderTimer();
  interval = setInterval(renderTimer, 250);
});
byId('stop').addEventListener('click', () => {
  clearInterval(interval);
  deadline = 0;
  text('timer-status', '');
  renderTimer();
});
byId('minutes').addEventListener('input', renderTimer);

function showOrder() {
  const order = ['drink', 'style', 'temperature'].map((id) => byId(id).value).filter(Boolean);
  text('order', order.join(' '));
}
for (const id of ['drink', 'style', 'temperature']) byId(id).addEventListener('change', showOrder);
showOrder();

function estimateWalk() {
  const distance = byId('distance');
  const minutes = Math.ceil(distance.valueAsNumber / 75);
  text('walking', distance.value && distance.validity.valid ? `About ${minutes} min` : 'Enter a valid distance.');
}
byId('distance').addEventListener('input', estimateWalk);
estimateWalk();

function storedOrders() {
  try {
    const list = JSON.parse(localStorage.getItem('lunch-lah-orders') || '[]');
    return Array.isArray(list) ? list.filter((item) => item && typeof item.name === 'string') : [];
  } catch {
    return [];
  }
}

let orders = storedOrders();
function saveOrders() {
  try {
    localStorage.setItem('lunch-lah-orders', JSON.stringify(orders));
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

let queued = 0;
function updateQueue(value) {
  queued = Math.max(0, value);
  text('queue', String(queued));
  byId('queue-less').disabled = queued === 0;
}
byId('queue-less').addEventListener('click', () => updateQueue(queued - 1));
byId('queue-more').addEventListener('click', () => updateQueue(queued + 1));
byId('queue-clear').addEventListener('click', () => updateQueue(0));
updateQueue(0);
