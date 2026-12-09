import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import router from "./router";
import * as dotenv from "dotenv";
import CustomError from "../errors";
import Logger from "../lib/logger";
import morganMiddleware from "../config/morgan.middleware";
import path from "path";
import { APP_CONFIG } from "../config/app.config";
import cron from 'node-cron'
//defining listner before event
import "../service/mail.config";
import autoAttendence from "../jobs/attendenceJobs";

dotenv.config();

const app = express();
app.use(
  cors({
    origin: APP_CONFIG.CORS_ORIGIN,
    credentials:true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// app.use(morgan("tiny"));
// morgan(":method :url :status :res[content-length] - :response-time ms");
app.use(morganMiddleware);
app.get("/logger", (_, res) => {
  Logger.error("This is an error log");
  Logger.warn("This is a warn log");
  Logger.info("This is a info log");
  Logger.http("This is a http log");
  Logger.debug("This is a debug log");

  res.send("Hello world");
});
cron.schedule('0 10 * * *', () => {
  autoAttendence();
  console.log("Auto attendence done for day");
});

app.use(
  "/uploads",
  express.static(path.join(__dirname, "..", "..", "uploads")),
);
app.use("/api/v1", router);

function errorHandler(
  err: CustomError,
  _req: Request,
  res: Response,
  next: NextFunction,
) {
  if (res.headersSent) {
    return next(err);
  }

  const message = err.message
    ? err.message
    : "There is some issue in backendside";
  const statusCode = err.statusCode ? err.statusCode : 500;

  res.status(statusCode).json({
    statusCode: statusCode,
    message: message,
  });
}
app.use(errorHandler);

export { app };
