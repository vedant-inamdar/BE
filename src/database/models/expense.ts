import mongoose, { Document, Schema } from 'mongoose';

export interface IExpense extends Document {
    userId: number;
    amount: number;
    category: string;
    description?: string;
    date: Date;
}

const ExpenseSchema: Schema = new Schema({
    userId: { type: Number, required: true, index: true },
    amount: { type: Number, required: true },
    category: { type: String, required: true },
    description: { type: String, default: '' },
    date: { type: Date, default: Date.now }
});

export default mongoose.model<IExpense>('Expense', ExpenseSchema);
