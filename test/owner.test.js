// These tests do not need WhatsApp. Run them with: npm test
const test = require('node:test');
const assert = require('node:assert/strict');

const { digits, isAllowedSender } = require('../src/owner');

test('digits keeps only the number', () => {
  assert.equal(digits('22961234567:3@s.whatsapp.net'), '22961234567');
  assert.equal(digits('+229 61 23 45 67'), '22961234567');
  assert.equal(digits(undefined), '');
});

test('the owner number is allowed', () => {
  assert.equal(isAllowedSender('22961234567@s.whatsapp.net', '22961234567'), true);
});

test('a device suffix does not block the owner', () => {
  assert.equal(isAllowedSender('22961234567:12@s.whatsapp.net', '22961234567'), true);
});

test('another number is blocked', () => {
  assert.equal(isAllowedSender('22969999999@s.whatsapp.net', '22961234567'), false);
});

test('a group chat is blocked', () => {
  assert.equal(isAllowedSender('120363000000000000@g.us', '22961234567'), false);
});

test('nobody is allowed when the owner number is not set', () => {
  assert.equal(isAllowedSender('22961234567@s.whatsapp.net', ''), false);
});
