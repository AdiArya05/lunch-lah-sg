const byId = (id) => document.getElementById(id);
const text = (id, value) => { byId(id).textContent = value; };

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
  const payment = (quantity) => quantity === 1 ? 'pays' : 'pay';
  text('split', remainder ? `${remainder} ${payment(remainder)} ${high} and ${count - remainder} ${payment(count - remainder)} ${low}.` : `${low} each`);
}
for (const id of ['bill', 'people']) byId(id).addEventListener('input', splitBill);
splitBill();
