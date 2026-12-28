import { defineConfig } from 'wxt';

export default defineConfig({
  modules: ['@wxt-dev/module-vue'],
  srcDir: 'src',
  manifest: {
    name: 'PrettyGaa',
    description: 'Interface modernizada para o SIGAA',
    permissions: ['storage', 'activeTab'],
  },
});