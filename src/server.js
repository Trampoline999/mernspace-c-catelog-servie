import app from "./app.js";
import logger from "./config/logger.js";
import config from "config";
import { initDb } from "./config/db.js";

const startServer = async () => {
    const PORT = config.get("server.port") || 5502;
    try {
        await initDb();
        logger.info("database connected successfully")

        app.listen(PORT, () => logger.info(`Listening on port ${PORT}`));

    } catch (err) {
        if (err instanceof Error) {
            logger.error(err.message);
            logger.on("finish", () => {
                process.exit(1);
            });
        }
    }
};

startServer();
