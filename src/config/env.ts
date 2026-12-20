import dotenv from "dotenv";

dotenv.config();

export const SUPPORTED_LANGS = ["id", "tl"] as const;
export type SupportedLang = (typeof SUPPORTED_LANGS)[number];

/**
 * Konfigurasi environment dan konstanta aturan bisnis Backend Proxy TagalogGO.
 */
export const env = {
  port: Number(process.env.PORT ?? 3000),
  nodeEnv: process.env.NODE_ENV ?? "development",
  firebaseProjectId: process.env.FIREBASE_PROJECT_ID ?? "",
  firebaseServiceAccountJson: process.env.FIREBASE_SERVICE_ACCOUNT_JSON ?? "",
  geminiApiKey: process.env.GEMINI_API_KEY ?? "",
  geminiModel: process.env.GEMINI_MODEL ?? "gemini-3.5-flash-lite",
  anthropicApiKey: process.env.ANTHROPIC_API_KEY ?? "",
  anthropicModel: process.env.ANTHROPIC_MODEL ?? "claude-3-5-haiku-latest",
  elevenLabsApiKey: process.env.ELEVENLABS_API_KEY ?? "",
  elevenLabsVoiceIdIndonesian:
    process.env.ELEVENLABS_VOICE_ID_ID ?? "21m00Tcm4TlvDq8ikWAM",
  elevenLabsVoiceIdTagalog:
    process.env.ELEVENLABS_VOICE_ID_TL ?? "21m00Tcm4TlvDq8ikWAM",
  dailyUserQuota: Number(process.env.DAILY_USER_QUOTA ?? 200),
  maxTextLength: 500, // BR-05: batas maksimal 500 karakter
};
