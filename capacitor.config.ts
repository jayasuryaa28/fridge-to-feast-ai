import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'era.jayasurya.fridgetofeast',
  appName: 'Fridge to Feast',
  webDir: 'dist',
  android: {
    allowMixedContent: true,
    backgroundColor: '#FAF6F0',
  },
};

export default config;
