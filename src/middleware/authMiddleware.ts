import { Request, Response, NextFunction } from "express";
import { getFirebaseAuth } from "../config/firebase";

/**
 * Middleware verifikasi header Authorization: Bearer <id_token> (SRS REQ-13 & Bab 5.3).
 * Mengembalikan HTTP 401 apabila token tidak ada, kedaluwarsa, atau tidak sah.
 */
export async function verifyFirebaseJwt(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({
      error: "UNAUTHORIZED",
      message: "Header Authorization Bearer token wajib disertakan.",
    });
    return;
  }

  const idToken = authHeader.slice("Bearer ".length).trim();
  if (!idToken) {
    res.status(401).json({
      error: "UNAUTHORIZED",
      message: "ID token kosong.",
    });
    return;
  }

  try {
    const decoded = await getFirebaseAuth().verifyIdToken(idToken);
    req.authUser = {
      uid: decoded.uid,
      email: decoded.email,
    };
    next();
  } catch {
    res.status(401).json({
      error: "TOKEN_INVALID_OR_EXPIRED",
      message: "Sesi tidak valid atau telah kedaluwarsa.",
    });
  }
}
