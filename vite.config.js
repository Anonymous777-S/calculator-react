import react from '@vitejs/plugin-react' 
import { defineConfig } from 'vite' 
  
// https://vite.dev/config/ 
export default defineConfig({ 
  plugins: [react()], 
  
  base: process.env.GITHUB_ACTIONS ? '/calculator-react/' : '/', 
  test: { 
    environment: 'jsdom', 
    setupFiles: './src/setupTests.js', 
  }, 
  preview: {
    allowedHosts: ['.onrender.com']
  }
}) 