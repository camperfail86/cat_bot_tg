require('dotenv').config();

const { Telegraf } = require('telegraf');

const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) => {
    ctx.reply('Привет 😺 Напиши /cute, и я пришлю тебе котика');
});

bot.command('cute', async (ctx) => {
    try {
        const response = await fetch('https://api.thecatapi.com/v1/images/search');
        const data = await response.json();

        const catImageUrl = data[0].url;

        await ctx.replyWithPhoto(catImageUrl, {
            caption: 'Держи котика 😺',
        });
    } catch (error) {
        console.error(error);
        ctx.reply('Не получилось загрузить котика 😿 Попробуй ещё раз');
    }
});

bot.launch();

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));

console.log('Бот запущен');