import { Router, Request, Response, NextFunction } from "express";
import { verifyFirebaseJwt } from "../middleware/authMiddleware";
import { perUserDailyQuota } from "../middleware/rateLimiter";
import { validateTranslatePayload, validateTtsPayload } from "../utils/validators";

export const apiRouter = Router();

/**
 * Kerangka awal rute POST /translate (integrasi layanan Claude API menyusul pada tahap berikutnya).
 */
apiRouter.post(
  "/translate",
  verifyFirebaseJwt,
  perUserDailyQuota,
  (req: Request, res: Response, next: NextFunction) => {
    try {
      validateTranslatePayload(req.body);
      res.status(501).json({
        error: "NOT_IMPLEMENTED",
        message: "Endpoint penerjemahan AI masih dalam tahap pengembangan.",
      });
    } catch (err) {
      next(err);
    }
  }
);

/**
 * Kerangka awal rute POST /tts (integrasi layanan ElevenLabs API menyusul pada tahap berikutnya).
 */
apiRouter.post(
  "/tts",
  verifyFirebaseJwt,
  perUserDailyQuota,
  (req: Request, res: Response, next: NextFunction) => {
    try {
      validateTtsPayload(req.body);
      res.status(501).json({
        error: "NOT_IMPLEMENTED",
        message: "Endpoint sintesis suara TTS masih dalam tahap pengembangan.",
      });
    } catch (err) {
      next(err);
    }
  }
);
