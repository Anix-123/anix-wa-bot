// These tests do not need WhatsApp. Run them with: npm test
process.env.PREFIX = '!';
process.env.BOT_NAME = 'Test Bot';
process.env.OWNER_NUMBER = '22961234567';

const test = require('node:test');
const assert = require('node:assert/strict');

const { runCommand } = require('../src/commands');

test('!help lists the commands', () => {
  const reply = runCommand('!help');

  assert.ok(reply, 'help must return a reply');
  assert.match(reply, /!help/);
  assert.match(reply, /!ping/);
  assert.match(reply, /!owner/);
  assert.match(reply, /Test Bot/);
});

test('!ping says the bot is online', () => {
  assert.equal(runCommand('!ping'), 'Pong. The bot is online.');
});

test('!owner shows the owner number', () => {
  assert.equal(runCommand('!owner'), 'Owner: +22961234567');
});

test('a command works with a space after the prefix', () => {
  assert.equal(runCommand('! ping'), 'Pong. The bot is online.');
});

test('an unknown command returns null', () => {
  assert.equal(runCommand('!nope'), null);
});

test('a message without the prefix returns null', () => {
  assert.equal(runCommand('hello'), null);
});

test('an empty message returns null', () => {
  assert.equal(runCommand(''), null);
  assert.equal(runCommand('!'), null);
  assert.equal(runCommand(undefined), null);
});
