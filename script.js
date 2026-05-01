document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('subscribe-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = new FormData(form).get('email');
  const stored = JSON.parse(localStorage.getItem('pmf_waitlist') || '[]');
  if (!stored.includes(email)) stored.push(email);
  localStorage.setItem('pmf_waitlist', JSON.stringify(stored));
  status.textContent = "You're on the local preview list. Backend email capture is the next step.";
  status.classList.add('success');
  form.reset();
});
