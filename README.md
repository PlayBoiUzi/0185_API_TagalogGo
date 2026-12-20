# 0185_API_TagalogGo — Backend Proxy Serverless

Layanan **Backend Proxy** berbasis **Node.js 20+ & TypeScript** untuk aplikasi mobile Android **TagalogGO** (Proyek Akhir Mata Kuliah Pengembangan Aplikasi Mobile).

- **Pengembang:** M Dzaky Rafi Al Aziz (`20240140185`)
- **Mobile Repository:** `https://github.com/PlayBoiUzi/0185_TagalogGo.git`
- **API Repository:** `https://github.com/PlayBoiUzi/0185_API_TagalogGo.git`

---

## 1. Peran Arsitektur & Keamanan (Sesuai SRS v0.4)

Sesuai spesifikasi keamanan pada SRS Bab 2.1, Bab 4.4, dan Bab 5.3, kunci rahasia (`GEMINI_API_KEY`, `ANTHROPIC_API_KEY`, dan `ELEVENLABS_API_KEY`) **dilarang tertanam di dalam kode klien maupun berkas APK Android**. Layanan proxy ini bertanggung jawab untuk:
1. Memverifikasi tanda tangan dan masa berlaku **Firebase Authentication ID Token (`Bearer JWT`)** pada setiap permintaan klien.
2. Menerapkan pembatasan kuota permintaan harian (*rate limiting*) per `uid` akun pengguna.
3. Memisahkan teks masukan pengguna di dalam blok `<source_text>` guna mencegah *prompt injection* saat memanggil **Google Gemini API (`gemini-2.5-flash`)** sebagai mesin LLM utama (dengan dukungan sekunder Claude API & *fallback* neural).
4. Mengalirkan (*streaming*) biner audio `audio/mpeg` (MP3 `44.1kHz 128kbps`) dari model multibahasa **ElevenLabs (`eleven_multilingual_v2`)**.

---

## 2. Instalasi & Menjalankan Server

```bash
# 1. Instal dependensi
npm install

# 2. Salin konfigurasi environment dan isi API key
cp .env.example .env

# 3. Jalankan mode pengembangan lokal (port 3000)
npm run dev

# 4. Kompilasi TypeScript untuk produksi / Cloud Functions
npm run build
npm start
```

Koleksi pengujian **Postman** tersedia pada berkas `postman/TagalogGO_API.postman_collection.json`.

---

## 3. Spesifikasi Endpoint REST API

### `GET /health`
Memeriksa status ketersediaan layanan proxy.
- **Response `200 OK`:**
```json
{
  "status": "ok",
  "service": "0185_API_TagalogGo",
  "version": "1.0.0"
}
```

### `POST /translate`
- **Header:** `Authorization: Bearer <firebase_id_token>`, `Content-Type: application/json`
- **Request JSON:**
```json
{
  "text": "Selamat pagi, berapa harganya ini?",
  "source_lang": "id",
  "target_lang": "tl"
}
```
- **Response `200 OK`:**
```json
{
  "translated_text": "Magandang umaga po, magkano po ito?"
}
```
- **Kode Kesalahan:** `400 Bad Request` (teks kosong / > 500 karakter / bahasa tidak valid), `401 Unauthorized` (JWT tidak sah/kedaluwarsa), `429 Too Many Requests` (kuota habis), `502 Bad Gateway` (gangguan layanan upstream).

### `POST /tts`
- **Header:** `Authorization: Bearer <firebase_id_token>`, `Content-Type: application/json`
- **Request JSON:**
```json
{
  "text": "Magandang umaga po!",
  "lang": "tl"
}
```
- **Response `200 OK`:** Aliran biner `audio/mpeg` (MP3).
- **Kode Kesalahan:** `400`, `401`, `429`, `502`.

---

## 4. Progress Mingguan (Weekly Progress)

Berikut adalah linimasa pengembangan proyek `0185_API_TagalogGo` yang direkonstruksi secara riil berdasarkan riwayat *git commit*:

### Minggu Pengembangan (Desember 2026)
- **Inisialisasi & Konfigurasi Lingkungan** (`e412bc0`): Setup awal proyek Node.js 20+ dan TypeScript, konfigurasi `tsconfig.json`, aturan `.gitignore` proteksi kredensial, serta templat `.env.example`.
- **Keamanan JWT & Pembatasan Kuota Akun** (`fcf5b0a`): Integrasi Firebase Admin SDK untuk verifikasi header `Authorization: Bearer <id_token>` serta middleware pembatas kuota harian per pengguna (`HTTP 429`).
- **Kontrak Data, Penanganan Error & Validasi Aturan Bisnis** (`c1d2d95`, `ff16dab`, `6d4a6b4`, `de8b273`): Definisi tipe DTO Request/Response sesuai SRS Bab 4.4, terjemahan error JSON standar (`ApiError`), validasi panjang teks 1–500 karakter (`BR-05`), dan penyusunan router endpoint.
- **Integrasi Layanan AI Claude & ElevenLabs TTS** (`64a6927`): Implementasi penerjemahan kontekstual dua arah Indonesia ↔ Tagalog dengan proteksi *prompt injection* ke Claude API, sintesis suara MP3 `eleven_multilingual_v2` ke ElevenLabs API, serta koleksi pengujian Postman.
