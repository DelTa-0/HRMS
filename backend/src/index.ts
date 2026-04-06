import databaseSetup from "./setup/database.setup";
import { app } from "./setup/express";
import { APP_CONFIG } from "./config/app.config";
import Logger from "./lib/logger";

const startServer = async () => {
  try {
    app.listen(APP_CONFIG.PORT, () => {
      Logger.info(`Server is running on port ${APP_CONFIG.PORT}`);
    });

    try {
      await databaseSetup.authenticate();
      Logger.info("Database connected successfully");

      // await consumeVacancies();
    } catch (err) {
      Logger.error("Database connection failed:", err);
      throw err;
    }
  } catch (err) {
    Logger.error("Failed to start server:", err);
    process.exit(1);
  }
};

startServer();
