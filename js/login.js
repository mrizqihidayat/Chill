function setupPasswordToggle(toggleId, inputId) {
  const toggleIcon = document.getElementById(toggleId);
  const passwordInput = document.getElementById(inputId);

  if (!toggleIcon || !passwordInput) return;

  toggleIcon.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';

    passwordInput.type = isPassword ? 'text' : 'password';
    toggleIcon.src = isPassword
      ? 'assets/eyeOn.png'
      : 'assets/eyeOff.png';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupPasswordToggle('togglePassword', 'password');

  const loginForm = document.querySelector('.form-login');

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    window.location.href = 'homepage.html';
  });
});