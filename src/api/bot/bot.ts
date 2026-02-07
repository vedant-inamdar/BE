import { Telegraf, Scenes, session, Markup } from 'telegraf';
import dotenv from 'dotenv';
import expense from '../../database/models/expense';
import user from '../../database/models/user';

dotenv.config();

// 1. Define Interface extending WizardContext
// This automatically fixes the 'cursor' error
interface MyWizardSession extends Scenes.WizardSessionData {
    amount?: number; // Custom property to store amount between steps
}

interface MyContext extends Scenes.WizardContext<MyWizardSession> {
    // You can add custom properties here if needed
    myProp?: string;
}

const bot = new Telegraf<MyContext>(process.env.BOT_TOKEN as string);

// --- WIZARD STEPS ---

// Step 1: Ask for Amount
const askAmount = async (ctx: MyContext) => {
    await ctx.reply('💰 How much did you spend? (Send a number)');
    return ctx.wizard.next();
};

// Step 2: Validate Amount & Ask Category
const askCategory = async (ctx: MyContext) => {
    // Helper to get text from message safely
    const message = ctx.message as any;
    const text = message?.text;
    const amount = parseFloat(text);

    if (isNaN(amount) || amount <= 0) {
        await ctx.reply('❌ Invalid amount. Please enter a valid number.');
        return; // Stay on this step
    }

    // Save amount to session state
    ctx.scene.session.amount = amount;

    await ctx.reply(
        '📂 Select a category:',
        Markup.inlineKeyboard([
            [
                Markup.button.callback('🍔 Food', 'Food'),
                Markup.button.callback('🚕 Travel', 'Travel')
            ],
            [
                Markup.button.callback('🏠 Rent', 'Rent'),
                Markup.button.callback('🛒 Grocery', 'Grocery')
            ],
            [Markup.button.callback('🎉 Fun', 'Fun'), Markup.button.callback('💡 Bills', 'Bills')]
        ])
    );

    return ctx.wizard.next();
};

// Step 3: Save to DB
const saveExpense = async (ctx: MyContext) => {
    if (!ctx.callbackQuery) {
        await ctx.reply('Please click a button above.');
        return;
    }

    // @ts-ignore
    const category = ctx.callbackQuery.data;
    const amount = ctx.scene.session.amount || 0;

    // Save to DB
    if (ctx.from) {
        await expense.create({
            userId: ctx.from.id,
            amount: amount,
            category: category,
            date: new Date()
        });
    }

    // Cleanup buttons
    await ctx.editMessageReplyMarkup(undefined);
    await ctx.reply(`✅ Saved: ₹${amount} for ${category}`);

    return ctx.scene.leave();
};

// --- SCENE SETUP ---

const addExpenseWizard = new Scenes.WizardScene<MyContext>(
    'add-expense-wizard',
    askAmount,
    askCategory,
    saveExpense
);

const stage = new Scenes.Stage<MyContext>([addExpenseWizard]);

// --- MIDDLEWARE ---
bot.use(session());
bot.use(stage.middleware());

// Auth Check
bot.use(async (ctx, next) => {
    const allowedId = parseInt(process.env.ALLOWED_USER_ID || '0');
    if (ctx.from?.id !== allowedId) {
        return ctx.reply('⛔ Access Denied.');
    }
    return next();
});

// --- COMMANDS ---

bot.command('start', async (ctx) => {
    if (!ctx.from) return;

    const existingUser = await user.findOne({ telegramId: ctx.from.id });
    if (!existingUser) {
        await user.create({
            telegramId: ctx.from.id,
            firstName: ctx.from.first_name,
            username: ctx.from.username
        });
    }

    ctx.reply('👋 Welcome! Use /add to track expenses.');
});

bot.command('add', (ctx) => {
    ctx.scene.enter('add-expense-wizard');
});

bot.command('report', async (ctx) => {
    if (!ctx.from) return;

    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const endOfMonth = new Date();
    endOfMonth.setMonth(endOfMonth.getMonth() + 1);
    endOfMonth.setDate(0);

    const report = await expense.aggregate([
        {
            $match: {
                userId: ctx.from.id,
                date: { $gte: startOfMonth, $lte: endOfMonth }
            }
        },
        {
            $group: {
                _id: '$category',
                total: { $sum: '$amount' },
                count: { $sum: 1 }
            }
        }
    ]);

    if (report.length === 0) {
        return ctx.reply('📉 No expenses found this month.');
    }

    let message = `📊 **${startOfMonth.toLocaleString('default', { month: 'long' })} Report**\n\n`;
    let total = 0;

    report.forEach((r) => {
        message += `• ${r._id}: ₹${r.total}\n`;
        total += r.total;
    });

    message += `\n💰 **Total: ₹${total}**`;
    ctx.replyWithMarkdown(message);
});

export default bot;
