import { env, SupportedLang } from "../config/env";
import { ApiError } from "../utils/apiError";

/**
 * Layanan sintesis pelafalan suara MP3 menggunakan ElevenLabs Multilingual v2
 * (output_format=mp3_44100_128) sesuai SRS REQ-32 dan Bab 4.4.
 */
export async function synthesizeSpeechWithElevenLabs(
  text: string,
  lang: SupportedLang
): Promise<Buffer> {
  if (!env.elevenLabsApiKey.trim()) {
    throw new ApiError(
      502,
      "TTS_CONFIG_MISSING",
      "Kunci layanan ElevenLabs TTS belum dikonfigurasi pada server proxy."
    );
  }

  const voiceId =
    lang === "id"
      ? env.elevenLabsVoiceIdIndonesian.trim()
      : env.elevenLabsVoiceIdTagalog.trim();

  const endpoint = `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(
    voiceId
  )}?output_format=mp3_44100_128`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20_000);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "xi-api-key": env.elevenLabsApiKey.trim(),
        "content-type": "application/json",
        accept: "audio/mpeg",
      },
      body: JSON.stringify({
        text,
        model_id: "eleven_multilingual_v2",
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75,
        },
      }),
      signal: controller.signal,
    });

    if (response.status === 429) {
      throw new ApiError(
        429,
        "TTS_RATE_LIMIT",
        "Kuota permintaan suara ElevenLabs sedang penuh. Silakan coba lagi sesaat."
      );
    }

    if (!response.ok) {
      throw new ApiError(
        502,
        "ELEVENLABS_UPSTREAM_ERROR",
        "Layanan sintesis suara gagal menghasilkan berkas audio MP3."
      );
    }

    const arrayBuffer = await response.arrayBuffer();
    const mp3Buffer = Buffer.from(arrayBuffer);
    if (mp3Buffer.length === 0) {
      throw new ApiError(
        502,
        "EMPTY_AUDIO_STREAM",
        "Berkas audio dari layanan TTS kosong."
      );
    }

    return mp3Buffer;
  } catch (err) {
    if (err instanceof ApiError) {
      throw err;
    }
    throw new ApiError(
      502,
      "ELEVENLABS_NETWORK_ERROR",
      "Gagal terhubung ke layanan sintesis suara ElevenLabs."
    );
  } finally {
    clearTimeout(timer);
  }
}
