// Start the bot, show the QR code, and answer commands.
const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason,
} = require('@whiskeysockets/baileys');
const qrcode = require('qrcode-terminal');
const pino = require('pino');

const config = require('./config');
const { runCommand } = require('./commands');
const { isAllowedSender } = require('./owner');

const logger = pino({ level: config.logLevel });

// Get the text from the different kinds of WhatsApp messages.
function getText(message) {
  if (!message) return '';
  return (
    message.conversation ||
    message.extendedTextMessage?.text ||
    message.imageMessage?.caption ||
    message.videoMessage?.caption ||
    ''
  );
}

async function start() {
  if (!config.ownerNumber) {
    console.log('OWNER_NUMBER is not set. The bot will answer no one. Add your number to .env and start again.');
  }

  const { state, saveCreds } = await useMultiFileAuthState(config.sessionPath);

  const sock = makeWASocket({
    auth: state,
    logger,
    printQRInTerminal: false,
    browser: ['Anix WA Bot', 'Chrome', '1.0.0'],
  });

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('connection.update', (update) => {
    const { connection, lastDisconnect, qr } = update;

    if (qr) {
      console.log('Scan this QR code with WhatsApp: open WhatsApp, then Linked devices, then Link a device.');
      qrcode.generate(qr, { small: true });
    }

    if (connection === 'open') {
      console.log(`${config.botName} is connected.`);
    }

    if (connection === 'close') {
      const code = lastDisconnect?.error?.output?.statusCode;

      if (code === DisconnectReason.loggedOut) {
        console.log('The phone logged out. Delete the auth folder and start the bot again.');
        process.exit(0);
      }

      console.log('Connection closed. Reconnecting...');
      start();
    }
  });

  sock.ev.on('messages.upsert', async ({ messages, type }) => {
    if (type !== 'notify') return;

    for (const msg of messages) {
      if (!msg.message || msg.key.fromMe) continue;

      // In a group, the sender is the participant. In a chat, it is the chat.
      const sender = msg.key.participant || msg.key.remoteJid;
      if (!isAllowedSender(sender, config.ownerNumber)) continue;

      const text = getText(msg.message).trim();
      const reply = runCommand(text);
      if (!reply) continue;

      try {
        await sock.sendMessage(msg.key.remoteJid, { text: reply }, { quoted: msg });
      } catch (error) {
        console.error('Could not send the reply:', error.message);
      }
    }
  });
}

start().catch((error) => {
  console.error('The bot stopped:', error);
  process.exit(1);
});
