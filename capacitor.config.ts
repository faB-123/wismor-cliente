import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.wismor.cliente',
  appName: 'Wismor Cliente',
  server: {
    url: 'https://wismor.com.mx/pos/login_cliente.php',
    androidScheme: 'https'
  }
};

export default config;