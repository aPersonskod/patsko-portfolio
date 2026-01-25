import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "patsko-portfolio", //name of repository in github
  server: {
    host: '0.0.0.0', // This makes the server accessible externally  
    
  },
})
