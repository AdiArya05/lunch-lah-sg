import { createClient } from '@supabase/supabase-js';

const choices = [
  { key: 'chicken-rice', name: 'Chicken rice', emoji: '🍗' },
  { key: 'laksa', name: 'Laksa', emoji: '🍜' },
  { key: 'nasi-lemak', name: 'Nasi lemak', emoji: '🍚' },
  { key: 'roti-prata', name: 'Roti prata', emoji: '🫓' },
];

const dateLabel = document.querySelector('#date');
const totalLabel = document.querySelector('#total');
const status = document.querySelector('#status');
const choicesList = document.querySelector('#choices');
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const client = supabaseUrl && publishableKey ? createClient(supabaseUrl, publishableKey) : null;
const timeZone = 'Asia/Singapore';
const dayFormat = new Intl.DateTimeFormat('sv-SE', { timeZone });
const titleFormat = new Intl.DateTimeFormat('en-SG', { timeZone, weekday: 'short', day: 'numeric', month: 'short' });

let browserId = crypto.randomUUID();
try {
  const saved = localStorage.getItem('lunch-lah-browser');
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(saved || '')) browserId = saved;
  localStorage.setItem('lunch-lah-browser', browserId);
} catch {
  // The current tab can still vote if browser storage is unavailable.
}

const cards = choices.map(({ key, name, emoji }) => {
  const button = document.createElement('button');
  button.className = 'choice';
  button.type = 'button';
  button.setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-label', name);
  button.disabled = true;
  button.innerHTML = `<span class="emoji" aria-hidden="true">${emoji}</span>
    <span class="label">${name}<span class="percent">—</span></span>
    <span class="bar" aria-hidden="true"><i></i></span>`;
  button.addEventListener('click', () => vote(key));
  choicesList.append(button);
  return { key, button, percent: button.querySelector('.percent'), bar: button.querySelector('i') };
});

let ownVote = null;
let saving = false;
let canVote = false;
let refreshVersion = 0;
let activeDay = dayFormat.format();

function updateButtons() {
  for (const { key, button } of cards) {
    button.disabled = saving || !canVote;
    button.setAttribute('aria-pressed', String(key === ownVote));
    button.setAttribute('aria-disabled', String(button.disabled || Boolean(ownVote)));
  }
}

function showResults(rows) {
  const numbers = new Map(rows.map(({ choice, votes }) => [choice, Number(votes)]));
  const total = [...numbers.values()].reduce((sum, count) => sum + count, 0);
  totalLabel.textContent = `${total.toLocaleString()} ${total === 1 ? 'vote' : 'votes'}`;
  for (const { key, percent, bar } of cards) {
    const share = total ? Math.round((numbers.get(key) || 0) * 100 / total) : 0;
    percent.textContent = `${share}%`;
    bar.style.width = `${share}%`;
  }
}

async function refresh() {
  const version = ++refreshVersion;
  const today = dayFormat.format();
  if (today !== activeDay) {
    activeDay = today;
    ownVote = null;
    canVote = false;
    updateButtons();
  }
  dateLabel.textContent = titleFormat.format();
  const [results, ballot] = await Promise.all([
    client.from('lunch_lah_results').select('choice, votes'),
    client.from('lunch_lah_votes').select('choice').eq('browser_id', browserId).maybeSingle(),
  ]);
  if (version !== refreshVersion) return;
  if (results.error || ballot.error) {
    status.textContent = 'Reconnecting to the poll…';
    return;
  }

  showResults(results.data);
  ownVote = ballot.data?.choice || null;
  canVote = true;
  updateButtons();
  if (!saving) status.textContent = ownVote ? 'Vote counted. Come back tomorrow for the next poll.' : 'Tap a dish to vote. One pick per browser each day.';
}

async function vote(choice) {
  if (!canVote || ownVote || saving) return;
  if (activeDay !== dayFormat.format()) {
    await refresh();
    return;
  }
  saving = true;
  updateButtons();
  status.textContent = 'Saving your vote…';
  const { error } = await client.from('lunch_lah_votes').insert({ choice, browser_id: browserId });
  saving = false;
  if (error && error.code !== '23505') {
    updateButtons();
    status.textContent = 'Could not save your vote. Try again.';
    return;
  }
  ownVote = choice;
  updateButtons();
  status.textContent = 'Vote counted. Come back tomorrow for the next poll.';
  await refresh();
}

if (client) {
  refresh();
  client.channel('lunch-lah-poll')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'lunch_lah_votes' }, refresh)
    .subscribe((state) => {
      if (state === 'SUBSCRIBED') refresh();
    });
  window.addEventListener('focus', refresh);
  window.setInterval(() => {
    if (!document.hidden) refresh();
  }, 15000);
} else {
  dateLabel.textContent = titleFormat.format();
  totalLabel.textContent = 'Offline';
  status.textContent = 'The poll database is awaiting configuration.';
}
