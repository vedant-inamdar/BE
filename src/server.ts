import http from 'http';
import app from './app';
import bot from './api/bot/bot'; // Updated import: Your Bot instance
import logger from './utils/winstonLogger';
import moment from 'moment-timezone';
import connectDB from './database/config/database';

const NAMESPACE = '[SERVER]:';
const PORT = process.env.PORT || 3000;

const server = http.createServer(app);

moment.tz.setDefault('Asia/Kolkata');

if (require.main === module) {
    (async () => {
        try {
            // 1. Connect to MongoDB
            await connectDB();
            logger.info(`${NAMESPACE} MongoDB connected successfully`);

            // 2. Start the Express HTTP Server
            // We start this first so the health check endpoint is live
            server.listen(PORT, () => {
                logger.info(`${NAMESPACE} Server started on port ${PORT}`);
            });

            // 3. Start the Telegram Bot
            console.log('🚀 Starting Bot...');

            // Handle graceful shutdown for the Bot
            process.once('SIGINT', () => bot.stop());
            process.once('SIGTERM', () => bot.stop());

            // Start polling (this keeps the process alive)
            // Telegraf launch
            bot.launch().then(() => {
                console.log('✅ Telegraf Bot is running...');
            });
        } catch (error: unknown) {
            logger.error(
                `${NAMESPACE} Startup Error: ${error instanceof Error ? error.message : error}`
            );
            process.exit(1);
        }
    })();
}

export default server;
