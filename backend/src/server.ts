import { app } from "./app.js";
import { env } from "./config/env.js";

const { PORT } = env;

app.listen(PORT, () => {
  console.warn(`🚀 Server running at http://localhost:${PORT}`);
  console.warn(`📦 Environment: ${env.NODE_ENV}`);
});
