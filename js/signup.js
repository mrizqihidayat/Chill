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
  setupPasswordToggle('toggleConfirmPassword', 'password_confirm');

  const form = document.querySelector('.form-signup');
  const password = document.getElementById('password');
  const confirmPassword = document.getElementById('password_confirm');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (password.value !== confirmPassword.value) {
      alert('Kata sandi dan konfirmasi tidak sama');
      return;
    }

    window.location.href = 'homepage.html';
  });
});