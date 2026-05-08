import proxy from "koa-proxies";
// import { hmrPlugin, presets } from '@open-wc/dev-server-hmr';

const hmr = process.argv.includes("--hmr");

export default {
  open: "/",
  watch: !hmr,

  nodeResolve: {
    exportConditions: ["browser", "development"],
  },

  appIndex: "./index.html",

  middleware: [
    proxy("/api-proxy", {
      target: "https://rickandmortyapi.com",
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api-proxy/, ""),
    }),
  ],

  plugins: [
    // hmr && hmrPlugin({ exclude: ['**/*/node_modules/**/*'], presets: [presets.litElement] }),
  ],
};
