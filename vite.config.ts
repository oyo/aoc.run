import { defineConfig } from 'vite-plus'
import { Config } from './src/aoc/config'

export default defineConfig({
  base: `${Config.BASE_UI}/`,
  define: { 'process.env': {} },
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  server: {
    port: Config.PORT,
    strictPort: true,
    proxy: {
      '/static': {
        target: Config.BASE_AOC,
        changeOrigin: true,
      },
      '/aoc.run/20': {
        target: Config.BASE_AOC,
        changeOrigin: true,
        rewrite: (path: string) => path.replace(/^\/aoc(\.run)?/, ''),
        configure: (proxy, _options) => {
          proxy.on('proxyReq', (proxyReq, _req, _res) => {
            proxyReq.setHeader('cookie', process.env.AOC_COOKIE ?? '')
          })
          proxy.on('proxyRes', (proxyRes, _req, _res) => {
            proxyRes.headers['Expires'] = 'Sun, 17 Jan 2038 19:14:07 GMT'
          })
        },
      },
    },
  },
  staged: {
    '*': 'vp check --fix',
  },
  test: {
    clearMocks: false,
  },
  fmt: {
    semi: false,
    singleQuote: true,
  },
  lint: {
    jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
    rules: { 'vite-plus/prefer-vite-plus-imports': 'error' },
    options: { typeAware: true, typeCheck: true },
  },
  build: {
    rollupOptions: {
      external: './public/**/*',
    },
  },
})
