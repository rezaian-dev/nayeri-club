// 🚀 Entry point: starts the HTTP server on the configured port.
import { createApp } from "./app";
import { config } from "./config";

createApp().listen(config.port, "0.0.0.0", () => {
  console.log(`[api] nayeri-api listening on port ${config.port}`);
});
