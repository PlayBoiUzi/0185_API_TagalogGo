import admin from "firebase-admin";
import { env } from "./env";

let initialized = false;

/**
 * Menginisialisasi Firebase Admin SDK untuk verifikasi tanda tangan dan masa berlaku
 * ID Token (JWT) pengguna pada setiap request (SRS Bab 5.3).
 */
export function getFirebaseAuth(): admin.auth.Auth {
  if (!initialized && admin.apps.length === 0) {
    if (env.firebaseServiceAccountJson.trim().length > 0) {
      const serviceAccount = JSON.parse(
        env.firebaseServiceAccountJson
      ) as admin.ServiceAccount;
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
    } else if (env.firebaseProjectId.trim().length > 0) {
      admin.initializeApp({
        projectId: env.firebaseProjectId.trim(),
      });
    } else {
      admin.initializeApp();
    }
    initialized = true;
  }
  return admin.auth();
}
