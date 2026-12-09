// Each command returns the text to send back.
const config = require('./config');

const commands = {
  help: () =>
    [
      `*${config.botName}*`,
      '',
      'Commands:',
      `${config.prefix}help - show this list`,
      `${config.prefix}ping - check that the bot is online`,
      `${config.prefix}owner - show the owner contact`,
    ].join('\n'),

  ping: () => 'Pong. The bot is online.',

  owner: () => {
    if (!config.ownerNumber) {
      return 'The owner number is not set.';
    }
    return `Owner: +${config.ownerNumber}`;
  },
};

// Return the reply text, or null when the text is not a known command.
function runCommand(text) {
  if (!text || !text.startsWith(config.prefix)) {
    return null;
  }

  const name = text.slice(config.prefix.length).trim().split(/\s+/)[0].toLowerCase();
  if (!name) {
    return null;
  }

  const handler = commands[name];
  return handler ? handler() : null;
}

module.exports = { runCommand, commands };
