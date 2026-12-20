import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import "./types/express";

export const app = express();

app.disable("x-powered-by");
app.use(cors());
app.use(express.json({ limit: "16kb" }));

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({
    status: "ok",
    service: "0185_API_TagalogGo",
    version: "1.0.0",
  });
});

// Global fallback error handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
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
});
