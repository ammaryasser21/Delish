(function () {
  var TAB_RADIO_NAME = 'profile-tab';

  function syncTabFromHash() {
    var hash = window.location.hash.slice(1);
    if (!hash) return;

    if (hash === 'new-addresses') {
      var tabAddresses = document.getElementById('tab-addresses');
      var modeNew = document.getElementById('mode-new');
      if (tabAddresses) tabAddresses.checked = true;
      if (modeNew) modeNew.checked = true;
      return;
    }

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
