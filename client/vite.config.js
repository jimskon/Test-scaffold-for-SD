import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default ({ mode }) => {
  const env = loadEnv(mode, '../server', '');
  const devPort = Number(env.CLIENT_DEV_PORT) || 5173;
  const backendPort = Number(env.PORT) || 4100;

  return defineConfig({
    plugins: [react()],
    server: {
      host: '0.0.0.0',
      port: devPort,
      proxy: {
        '/api': {
          target: `http://localhost:${backendPort}`,
          changeOrigin: true
        }
      }
    }
  });
};
