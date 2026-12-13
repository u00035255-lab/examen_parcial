const form = document.getElementById('loginForm');
const email = document.getElementById('email');
const password = document.getElementById('password');
const btn = document.getElementById('submitBtn');
const spinner = btn.querySelector('.spinner-border');
const label = btn.querySelector('.label');
const errorBox = document.getElementById('authError');

[email, password].forEach((input) => {
  input.addEventListener('input', () => {
    input.classList.remove('is-invalid');
    errorBox.classList.add('d-none');
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  const passOk = password.value.length > 0;

  email.classList.toggle('is-invalid', !emailOk);
  password.classList.toggle('is-invalid', !passOk);
  if (!emailOk || !passOk) return;

  btn.disabled = true;
  spinner.classList.remove('d-none');
  label.textContent = 'Verificando...';

  fetch('login.php', { method: 'POST', body: new URLSearchParams({
    email: email.value.trim(),
    password: password.value
  }) })
    .then((res) => {
      if (res.ok) {
        window.location.href = 'bienvenida.html';
        return;
      }
      if (res.status === 401) {
        showError('El correo o la contraseña no son correctos.');
        password.value = '';
        password.focus();
      } else {
        showError('Error del servidor. Inténtalo más tarde.');
      }
    })
    .catch(() => showError('No se pudo conectar con el servidor.'));
});

function showError(message) {
  btn.disabled = false;
  spinner.classList.add('d-none');
  label.textContent = 'Iniciar sesión';
  errorBox.textContent = message;
  errorBox.classList.remove('d-none');
}