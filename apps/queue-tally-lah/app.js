const byId = (id) => document.getElementById(id);
const text = (id, value) => { byId(id).textContent = value; };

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
