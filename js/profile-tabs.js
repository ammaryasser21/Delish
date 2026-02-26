(function () {
  var TAB_RADIO_NAME = 'profile-tab';

  function syncTabFromHash() {
    var hash = window.location.hash.slice(1);
    if (!hash) return;
    var tabRadio = document.getElementById(hash);
    if (tabRadio && tabRadio.name === TAB_RADIO_NAME && tabRadio.type === 'radio') {
      tabRadio.checked = true;
    }
  }

  function init() {
    syncTabFromHash();
    window.addEventListener('hashchange', syncTabFromHash);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
