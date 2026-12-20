import { Request, Response, NextFunction } from "express";
import { env } from "../config/env";

interface DailyUsageRecord {
  dateKey: string;
  count: number;
}

const usageByUid = new Map<string, DailyUsageRecord>();

function currentDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Middleware pembatasan laju permintaan (rate limiting) kuota harian per akun (uid)
 * sesuai SRS Bab 2.1, REQ-26 (HTTP 429), dan Bab 5.3.
 */
export function perUserDailyQuota(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const uid = req.authUser?.uid;
  if (!uid) {
    res.status(401).json({
      error: "UNAUTHORIZED",
      message: "Identitas pengguna belum terverifikasi.",
    });
    return;
  }

  const today = currentDateKey();
  const record = usageByUid.get(uid);

  if (!record || record.dateKey !== today) {
    usageByUid.set(uid, { dateKey: today, count: 1 });
    next();
    return;
  }

  if (record.count >= env.dailyUserQuota) {
    res.status(429).json({
      error: "QUOTA_EXCEEDED",
      message: "Kuota harian akun Anda telah habis. Silakan coba lagi besok.",
    });
    return;
  }

  record.count += 1;
  next();
}
