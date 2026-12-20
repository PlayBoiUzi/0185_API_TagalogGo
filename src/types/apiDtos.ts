import { SupportedLang } from "../config/env";

/**
 * Spesifikasi struktur JSON Request & Response sesuai SRS Bab 4.4.
 */
export interface TranslateRequestDto {
  text: string;
  source_lang: SupportedLang;
  target_lang: SupportedLang;
}

export interface TranslateResponseDto {
  translated_text: string;
}

export interface TtsRequestDto {
  text: string;
  lang: SupportedLang;
}

export interface ApiErrorResponseDto {
  error: string;
  message: string;
}
