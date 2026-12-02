(() => {
  const installButton = document.getElementById('pwaInstallButton');
  if (!installButton) return;

  let deferredInstallPrompt = null;
  const isInstalled = window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  if (isInstalled) {
    installButton.hidden = true;
    return;
  }

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredInstallPrompt = event;
    installButton.hidden = false;
    installButton.disabled = false;
  });

  installButton.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;

    const installEvent = deferredInstallPrompt;
    deferredInstallPrompt = null;
    installButton.disabled = true;
    installButton.textContent = 'جارٍ فتح نافذة التثبيت…';

    try {
      await installEvent.prompt();
      await installEvent.userChoice;
    } catch {
      // The browser controls whether installation is available or accepted.
    } finally {
      installButton.hidden = true;
      installButton.disabled = false;
      installButton.textContent = '⬇️ تثبيت التطبيق';
    }
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    installButton.hidden = true;
  });
})();
