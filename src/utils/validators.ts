import { env, SUPPORTED_LANGS, SupportedLang } from "../config/env";
import { TranslateRequestDto, TtsRequestDto } from "../types/apiDtos";
import { ApiError } from "./apiError";

export function isSupportedLang(value: unknown): value is SupportedLang {
  return (
    typeof value === "string" &&
    (SUPPORTED_LANGS as readonly string[]).includes(value)
  );
}

export function validateTextContent(raw: unknown): string {
  if (typeof raw !== "string" || raw.trim().length === 0) {
    throw new ApiError(
      400,
      "INVALID_TEXT",
      "Teks masukan tidak boleh kosong atau hanya berisi karakter spasi."
    );
  }
  if (raw.length > env.maxTextLength) {
    throw new ApiError(
      400,
      "TEXT_TOO_LONG",
      `Teks masukan melebihi batas maksimal ${env.maxTextLength} karakter.`
    );
  }
  return raw.trim();
}

/**
 * Memvalidasi payload POST /translate sesuai SRS Bab 4.4 dan aturan bisnis BR-05.
 */
export function validateTranslatePayload(body: unknown): TranslateRequestDto {
  const payload = (body ?? {}) as Record<string, unknown>;
  const cleanText = validateTextContent(payload.text);

  if (!isSupportedLang(payload.source_lang) || !isSupportedLang(payload.target_lang)) {
    throw new ApiError(
      400,
      "INVALID_LANGUAGE_CODE",
      "Kode bahasa wajib bernilai 'id' atau 'tl'."
    );
  }

  if (payload.source_lang === payload.target_lang) {
    throw new ApiError(
      400,
      "IDENTICAL_LANGUAGE_PAIR",
      "Bahasa sumber dan bahasa target tidak boleh sama."
    );
  }

  return {
    text: cleanText,
    source_lang: payload.source_lang,
    target_lang: payload.target_lang,
  };
}

/**
 * Memvalidasi payload POST /tts sesuai SRS Bab 4.4 dan aturan bisnis BR-05.
 */
export function validateTtsPayload(body: unknown): TtsRequestDto {
  const payload = (body ?? {}) as Record<string, unknown>;
  const cleanText = validateTextContent(payload.text);

  if (!isSupportedLang(payload.lang)) {
    throw new ApiError(
      400,
      "INVALID_LANGUAGE_CODE",
      "Kode bahasa pelafalan wajib bernilai 'id' atau 'tl'."
    );
  }

  return {
    text: cleanText,
    lang: payload.lang,
  };
}
