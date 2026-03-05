(function () {
  var form = document.getElementById('profile-form');
  var submitBtn = document.getElementById('profile-form-submit');
  if (!form || !submitBtn) return;

  form.addEventListener('submit', function (e) {
    if (submitBtn.textContent.trim() === 'تعديل') {
      e.preventDefault();
      e.stopImmediatePropagation();
      [].slice.call(form.querySelectorAll('input')).forEach(function (input) {
        input.removeAttribute('disabled');
      });
      submitBtn.textContent = 'حفظ التعديلات';
    }
  }, true);
})();
