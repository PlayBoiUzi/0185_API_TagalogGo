import { Router, Request, Response, NextFunction } from "express";
import { verifyFirebaseJwt } from "../middleware/authMiddleware";
import { perUserDailyQuota } from "../middleware/rateLimiter";
import { validateTranslatePayload, validateTtsPayload } from "../utils/validators";
import { translateWithClaude } from "../services/claudeService";
import { synthesizeSpeechWithElevenLabs } from "../services/elevenLabsService";
import { TranslateResponseDto } from "../types/apiDtos";

export const apiRouter = Router();

/**
 * POST /translate
 * Menerjemahkan teks dua arah Indonesia <-> Tagalog (1..500 karakter) melalui Claude API.
 */
apiRouter.post(
  "/translate",
  verifyFirebaseJwt,
  perUserDailyQuota,
  async (
    req: Request,
    res: Response<TranslateResponseDto>,
    next: NextFunction
  ): Promise<void> => {
    try {
      const payload = validateTranslatePayload(req.body);
      const translatedText = await translateWithClaude(
        payload.text,
        payload.source_lang,
        payload.target_lang
      );
      res.status(200).json({
        translated_text: translatedText,
      });
    } catch (err) {
      next(err);
    }
  }
);

/**
 * POST /tts
 * Menghasilkan aliran biner audio/mpeg (MP3) menggunakan ElevenLabs eleven_multilingual_v2.
 */
apiRouter.post(
  "/tts",
  verifyFirebaseJwt,
  perUserDailyQuota,
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const payload = validateTtsPayload(req.body);
      const mp3Buffer = await synthesizeSpeechWithElevenLabs(
        payload.text,
        payload.lang
      );
      res.setHeader("Content-Type", "audio/mpeg");
      res.setHeader("Content-Length", mp3Buffer.length.toString());
      res.setHeader("Cache-Control", "private, max-age=86400");
      res.status(200).send(mp3Buffer);
    } catch (err) {
      next(err);
    }
  }
);
