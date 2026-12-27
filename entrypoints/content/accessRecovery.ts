export const isCheckpointOrWallPage = (): boolean => {
  const path = window.location.pathname.toLowerCase();
  if (path.startsWith('/cs/') || path.includes('tloading') || path.includes('hloading')) {
    return true;
  }
  return Boolean(document.querySelector('#btn-continue, #challenge-form'));
};

export const isRateLimitErrorPage = (): boolean => {
  const path = window.location.pathname.toLowerCase();
  const bodyText = (document.body?.textContent ?? '').toLowerCase();
  if (bodyText.includes('aradığınız sayfaya ulaşılamadı')) {
    return false;
  }
  if (path.includes('olagan-disi-kullanim')) return true;
  if (document.querySelector('.error-page-container.too-many-requests')) return true;
  return (
    bodyText.includes('olağan dışı erişim tespit ettik') || bodyText.includes('unusual access')
  );
};

export const applyAccessRecoveryBanner = (): void => {
  if (!isRateLimitErrorPage()) return;
  if (document.querySelector('.sm-access-recovery-bar')) return;

  const bar = document.createElement('div');
  bar.className = 'sm-access-recovery-bar';
  bar.style.cssText =
    'margin:12px auto;max-width:680px;padding:10px 14px;background:#fff8e1;border:1px solid #ffe082;border-radius:3px;display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:12.5px;color:#5c3d00;';

  const text = document.createElement('span');
  text.textContent =
    'Sahibinden Manager: "Olağan dışı erişim" uyarısı algılandı. cdid çerezini temizleyip geri dönmeyi deneyebilirsiniz.';

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = 'cdid Temizle & Geri Dön';
  btn.style.cssText =
    'padding:6px 12px;background:#417abb;color:#fff;border:none;border-radius:2px;font-weight:600;font-size:12px;cursor:pointer;white-space:nowrap;';
  btn.addEventListener('click', () => {
    void browser.runtime.sendMessage({ type: 'SM_COOKIES_RESET_CDID' }).then(() => {
      window.history.back();
    });
  });

  bar.append(text, btn);
  const container = document.querySelector('.error-page-container') ?? document.body;
  container.insertBefore(bar, container.firstChild);
};
