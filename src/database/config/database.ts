import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { applicationModeConstants } from '../../constants/applicationModeConstants';

/* 1. Load the correct environment variables based on NODE_ENV */
const env = process.env.NODE_ENV || applicationModeConstants.DEVELOPMENT;

// Loads .env.development, .env.production, etc.
dotenv.config({ path: `.env.${env}` });

/* 2. Create the connection function */
const connectDB = async (): Promise<void> => {
    try {
        const mongoURI = process.env.MONGO_URI;

        if (!mongoURI) {
            throw new Error(`❌ MONGO_URI is missing in .env.${env} file`);
        }

        const conn = await mongoose.connect(mongoURI);``

        console.log(`✅ MongoDB Connected: ${conn.connection.host} [Environment: ${env}]`);
    } catch (error) {
        console.error(`❌ MongoDB Connection Error: ${(error as Error).message}`);

        // Exit process with failure
        process.exit(1);
    }
};

export default connectDB;
