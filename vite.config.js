import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import commonjs from "vite-plugin-commonjs";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), commonjs()],
  base: "/patsko-portfolio", //name of repository in github
  server: {
    host: '0.0.0.0', // This makes the server accessible externally  
    
  },
  build: {
    commonjsOptions: { transformMixedEsModules: true } // Change
  }
})
