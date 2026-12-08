const IS_DEV_QA = import.meta.env.DEV || import.meta.env.VITE_SM_QA === 'true';

export default defineBackground(() => {
  console.log('Sahibinden Manager Background: Aktif');

  browser.runtime.onMessage.addListener((message) => {
    if (IS_DEV_QA && message.type === 'SM_DEV_RELOAD') {
      browser.runtime.reload();
      return;
    }
    if (message.type === 'DOWNLOAD_IMAGE' && message.url) {
      browser.downloads.download({
        url: message.url,
        filename: message.filename || `sahibinden_${Date.now()}.jpg`,
        saveAs: false,
      });
    } else if (message.type === 'OPEN_TABS' && Array.isArray(message.urls)) {
      message.urls.forEach((url: string) => {
        if (typeof url === 'string' && url.startsWith('http')) {
          browser.tabs.create({
            url,
            active: false,
          });
        }
      });
    }
  });
});
