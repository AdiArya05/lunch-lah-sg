const byId = (id) => document.getElementById(id);
const text = (id, value) => { byId(id).textContent = value; };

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
