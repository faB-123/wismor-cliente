import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.wismor.cliente',
  appName: 'Wismor Cliente',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  }
};

export default config;