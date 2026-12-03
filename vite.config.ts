import { defineConfig, type Plugin } from "vite";
import vue from "@vitejs/plugin-vue";

function staticSubpathPlugin(): Plugin {
  const rewriteSubpath = (middlewares: { use: Function }) => {
    middlewares.use((req: any, res: any, next: any) => {
      if (req.url === "/mukhtasar_manar") {
        res.writeHead(301, { Location: "/mukhtasar_manar/" });
        res.end();
        return;
      }
      if (req.url === "/mukhtasar_manar/") {
        req.url = "/mukhtasar_manar/index.html";
      }
      next();
    });
  };

  return {
    name: "static-subpath-index",
    configureServer(server) {
      rewriteSubpath(server.middlewares);
    },
    configurePreviewServer(server) {
      rewriteSubpath(server.middlewares);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  base: "./",
  plugins: [vue(), staticSubpathPlugin()],
  server: {
    port: 3000,
    host: true,
  },
  preview: {
    port: 3000,
    host: true,
  },
});
