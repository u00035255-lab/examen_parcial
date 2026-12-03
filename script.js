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

  setTimeout(() => {
    btn.disabled = false;
    spinner.classList.add('d-none');
    label.textContent = 'Iniciar sesión';
    errorBox.textContent = 'El correo o la contraseña no son correctos.';
    errorBox.classList.remove('d-none');
    password.value = '';
    password.focus();
  }, 1200);
});