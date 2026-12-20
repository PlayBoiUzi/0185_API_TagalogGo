import express, { Request, Response } from "express";
import cors from "cors";
import "./types/express";
import { apiRouter } from "./routes/apiRouter";
import { globalErrorHandler } from "./utils/apiError";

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

app.use(apiRouter);
app.use(globalErrorHandler);
