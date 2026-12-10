const byId = (id) => document.getElementById(id);
const text = (id, value) => { byId(id).textContent = value; };

const menu = ['Chicken rice', 'Laksa', 'Nasi lemak', 'Roti prata', 'Char kway teow', 'Fishball noodles'];
let previousDish = '';
byId('spin').addEventListener('click', () => {
  const options = menu.filter((dish) => dish !== previousDish);
  previousDish = options[Math.floor(Math.random() * options.length)];
  text('dish', previousDish);
});
