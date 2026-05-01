document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('subscribe-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const email = new FormData(form).get('email');
  const button = form.querySelector('button[type="submit"]');

  button.disabled = true;
  button.textContent = 'Subscribing…';
  status.textContent = 'Adding you to the waitlist…';
  status.classList.remove('success', 'error');

  try {
    const response = await fetch('/api/subscribe', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email })
    });
    const data = await response.json();

    if (!response.ok || !data.ok) {
      throw new Error(data.error || 'Please try again.');
    }

    status.textContent = data.message || "You're on the list. We'll email you when invites open.";
    status.classList.add('success');
    form.reset();
  } catch (error) {
    status.textContent = error.message || 'Something went wrong. Please try again.';
    status.classList.add('error');
  } finally {
    button.disabled = false;
    button.textContent = 'Subscribe';
  }
});
