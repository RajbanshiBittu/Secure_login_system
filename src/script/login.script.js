
document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const loginMessage = document.getElementById('loginMessage');

  if (!loginForm) {
    console.error('Login form not found!');
    return;
  }

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Get values from form
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!email || !password) {
      loginMessage.innerText = 'All fields are required.';
      return;
    }

    loginMessage.innerText = 'Logging in...';

    try {
      const res = await fetch('http://localhost:5030/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        loginMessage.innerText = data.message || `Login failed (${res.status})`;
        console.error('Login failed:', res.status, data);
        return;
      }

      loginMessage.innerText = data.message || 'User login successful.';
      loginForm.reset();

      // Optional: redirect after login
      window.location.href = 'index.html';

    } catch (error) {
      loginMessage.innerText = 'User login failed. Please try again later.';
      console.error('Login error:', error);
    }
  });
});
