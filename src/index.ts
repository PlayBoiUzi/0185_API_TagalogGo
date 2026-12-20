import { onRequest } from "firebase-functions/v2/https";
import { app } from "./app";
import { env } from "./config/env";

// Export sebagai Firebase Cloud Function (region Jakarta: asia-southeast2) sesuai SRS Bab 2.1
export const api = onRequest(
  {
    region: "asia-southeast2",
    timeoutSeconds: 30,
    memory: "256MiB",
  },
  app
);

// Mendukung eksekusi server standalone untuk pengembangan/pengujian lokal (npm run dev / npm start)
if (require.main === module) {
  app.listen(env.port, () => {
    console.log(
      `[0185_API_TagalogGo] Backend proxy listening on port ${env.port} (${env.nodeEnv})`
    );
  });
}
