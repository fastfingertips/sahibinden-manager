import { analyzeMessageSecurity } from '@/utils/messageSecurity';

const STORAGE_KEY = 'local:isMessageShieldEnabled';
const BANNER_CLASS = 'sm-msg-warning-banner';
const CHECKED_ATTR = 'data-sm-msg-checked';

let isMessageShieldEnabled = true;

const clearMessageWarnings = (): void => {
  document.querySelectorAll(`.${BANNER_CLASS}`).forEach((el) => el.remove());
  document.querySelectorAll(`[${CHECKED_ATTR}]`).forEach((el) => el.removeAttribute(CHECKED_ATTR));
};

export const applyMessageShield = (): void => {
  if (!isMessageShieldEnabled) {
    clearMessageWarnings();
    return;
  }

  const path = window.location.pathname.toLowerCase();
  if (!path.includes('mesajlar')) return;

  const messageNodes = document.querySelectorAll<HTMLElement>(
    '.message-item, .conversation-message, .message-content, .message-text, [class*="message-body"]',
  );

  messageNodes.forEach((node) => {
    if (node.getAttribute(CHECKED_ATTR) === '1') return;
    if (node.querySelector(`.${BANNER_CLASS}`)) return;

    const text = (node.textContent ?? '').trim();
    if (!text) return;

    node.setAttribute(CHECKED_ATTR, '1');
    const result = analyzeMessageSecurity(text);
    if (!result.isSuspicious) return;

    const banner = document.createElement('div');
    banner.className = BANNER_CLASS;

    const title = document.createElement('div');
    title.className = 'sm-msg-warning-title';
    title.textContent = `Güvenlik Uyarısı: ${result.signals.join(' · ')}`;

    const desc = document.createElement('div');
    desc.textContent =
      'Sahibinden.com dışındaki ödeme, kapora veya giriş bağlantılarına dikkat edin.';

    banner.append(title, desc);

    if (result.unverifiedLinks.length > 0) {
      const linksEl = document.createElement('div');
      linksEl.className = 'sm-msg-warning-links';
      linksEl.textContent = `Bağlantılar: ${result.unverifiedLinks.join(', ')}`;
      banner.appendChild(linksEl);
    }

    node.appendChild(banner);
  });
};

export const initMessageShield = (): void => {
  void storage.getItem<boolean>(STORAGE_KEY).then((val) => {
    isMessageShieldEnabled = val !== false;
    applyMessageShield();
  });

  storage.watch<boolean>(STORAGE_KEY, (newVal) => {
    isMessageShieldEnabled = newVal !== false;
    applyMessageShield();
  });
};
