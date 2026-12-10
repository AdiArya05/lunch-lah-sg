const byId = (id) => document.getElementById(id);
const text = (id, value) => { byId(id).textContent = value; };

function showOrder() {
  const order = ['drink', 'style', 'temperature'].map((id) => byId(id).value).filter(Boolean);
  text('order', order.join(' '));
}
for (const id of ['drink', 'style', 'temperature']) byId(id).addEventListener('change', showOrder);
showOrder();
