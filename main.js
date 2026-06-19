document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const success = document.getElementById('formSuccess');
  this.querySelectorAll('input, select, textarea').forEach(el => el.value = '');
  success.hidden = false;
  setTimeout(() => { success.hidden = true; }, 5000);
});
