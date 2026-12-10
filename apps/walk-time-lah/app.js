const byId = (id) => document.getElementById(id);
const text = (id, value) => { byId(id).textContent = value; };

function estimateWalk() {
  const distance = byId('distance');
  const minutes = Math.ceil(distance.valueAsNumber / 75);
  text('walking', distance.value && distance.validity.valid ? `About ${minutes} min` : 'Enter a valid distance.');
}
byId('distance').addEventListener('input', estimateWalk);
estimateWalk();
