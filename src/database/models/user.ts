import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
    telegramId: number;
    firstName: string;
    username?: string;
    createdAt: Date;
}

const UserSchema: Schema = new Schema({
    telegramId: { type: Number, required: true, unique: true },
    firstName: { type: String, required: true },
    username: { type: String },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IUser>('User', UserSchema);
