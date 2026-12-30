import { defineConfig, type UserManifest } from 'wxt';

export default defineConfig({
  modules: ['@wxt-dev/module-vue'],
  srcDir: 'src',
  manifest: ({ browser }) => {
    const manifest: UserManifest = {
      name: 'PrettyGaa',
      description: 'Interface modernizada para o SIGAA',
      permissions: ['storage', 'activeTab'],
      icons: {
        16: 'icon/16.png',
        32: 'icon/32.png',
        48: 'icon/48.png',
        128: 'icon/128.png',
      },
    };

    if (browser === 'firefox') {
      manifest.browser_specific_settings = {
        gecko: {
          id: 'prettygaa@rynwllngtn.github.io',
          strict_min_version: '140.0',
          data_collection_permissions: {
            required: ['none'],
          },
        },
        gecko_android: {
          strict_min_version: '142.0',
        },
      };
    }

    return manifest;
  },
});