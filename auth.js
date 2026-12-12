document.querySelectorAll('.toggle').forEach(function (button) {
  button.addEventListener('click', function () {
    var password = document.getElementById(button.getAttribute('aria-controls'));
    var showing = password.type === 'password';
    password.type = showing ? 'text' : 'password';
    button.textContent = showing ? 'Hide password' : 'Show password';
    button.setAttribute('aria-pressed', showing);
  });
});

document.querySelectorAll('.auth-form').forEach(function (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    form.querySelector('.form-message').textContent = 'This form is ready to connect to an account system.';
  });
});
