const TelegramBot = require('node-telegram-bot-api');
require('dotenv').config();

const token = process.env.BOT_TOKEN;

if (!token) {
  console.error('Token do Telegram não configurado!');
  process.exit(1);
}

const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    '💜 Bem-vindo ao Meu Mundinho Store! Digite /ajuda para conhecer nossos comandos.'
  );
});

bot.onText(/\/ajuda/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    '🤖 Comandos disponíveis:\n/start - Iniciar\n/ajuda - Ajuda'
  );
});

console.log('Meu Mundinho Store está funcionando!');
