import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // O site fica num subcaminho do domínio do portfólio: carolcorax.com/tavernadoloot/
  // O Vite expõe este valor ao código como import.meta.env.BASE_URL.
  // Se mudar aqui, mudar também o `base_path` e as `routes` em wrangler.jsonc.
  base: '/tavernadoloot/',
  plugins: [react()],
})
