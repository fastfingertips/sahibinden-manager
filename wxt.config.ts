import { defineConfig } from 'wxt';
import tailwindcss from '@tailwindcss/vite';

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  targetBrowsers: ['chrome', 'firefox'],
  zip: {
    excludeSources: ['local-*/**', 'sahibinden_dump/**'],
  },
  vite: () => ({
    plugins: [tailwindcss()],
  }),
  manifest: ({ browser: targetBrowser }) => {
    const isChrome = targetBrowser !== 'firefox';
    const permissions = ['storage', 'downloads', 'activeTab', 'contextMenus', 'cookies'];
    if (isChrome) {
      permissions.push('sidePanel', 'tabGroups');
    }

    return {
      name: 'Sahibinden Manager',
      short_name: 'SM Manager',
      description:
        'Sahibinden.com için kompakt liste, ziyaret takibi, ilan eleme, not defteri ve gelişmiş filtreleme araçları.',
      options_ui: {
        page: 'options.html',
        open_in_tab: true,
      },
      omnibox: {
        keyword: 'sm',
      },
      action: {
        default_title: 'Sahibinden Manager',
        default_icon: {
          16: 'icon/16.png',
          32: 'icon/32.png',
          48: 'icon/48.png',
          128: 'icon/128.png',
        },
      },
      ...(isChrome
        ? {
            side_panel: { default_path: 'options.html' },
            commands: {
              'open-side-panel': {
                suggested_key: { default: 'Alt+Shift+S' },
                description: 'Sahibinden Manager yan panelini aç',
              },
            },
          }
        : {
            browser_specific_settings: {
              gecko: {
                id: 'sahibinden-manager@fastfingertips.github.io',
                strict_min_version: '109.0',
                data_collection_permissions: {
                  required: ['none'],
                },
              },
            },
          }),
      permissions,
      host_permissions: ['https://*.sahibinden.com/*'],
      homepage_url: 'https://github.com/fastfingertips/sahibinden-manager',
    };
  },
});
