// Read the settings from the .env file.
require('dotenv').config();

const config = {
  botName: process.env.BOT_NAME || 'Anix WA Bot',
  prefix: process.env.PREFIX || '!',
  ownerNumber: process.env.OWNER_NUMBER || '',
  sessionPath: process.env.SESSION_PATH || 'auth',
  logLevel: process.env.LOG_LEVEL || 'silent',
};

module.exports = config;
