import { Request, Response, NextFunction } from "express";
import { ApiErrorResponseDto } from "../types/apiDtos";

/**
 * Kelas kesalahan terstandar untuk memetakan status HTTP (400, 401, 429, 502)
 * beserta pesan JSON berbahasa Indonesia sesuai SRS Bab 4.4.
 */
export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly errorCode: string;

  constructor(statusCode: number, errorCode: string, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.errorCode = errorCode;
  }
}

export function globalErrorHandler(
  err: Error,
  _req: Request,
  res: Response<ApiErrorResponseDto>,
  _next: NextFunction
): void {
  if (err instanceof ApiError) {
    res.status(err.statusCode).json({
      error: err.errorCode,
      message: err.message,
    });
    return;
  }

  if (err instanceof SyntaxError && "body" in err) {
    res.status(400).json({
      error: "BAD_REQUEST",
      message: "Format body JSON tidak valid.",
    });
    return;
  }

  res.status(500).json({
    error: "INTERNAL_SERVER_ERROR",
    message: "Terjadi kesalahan internal pada server proxy.",
  });
}
