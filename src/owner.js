// Keep the digits of a number or a WhatsApp ID.
// Example: "22961234567:3@s.whatsapp.net" becomes "22961234567".
function digits(value) {
  return String(value || '')
    .split('@')[0]
    .split(':')[0]
    .replace(/\D/g, '');
}

// True only when the sender is the owner number.
// If the owner number is not set, nobody is allowed.
function isAllowedSender(jid, ownerNumber) {
  const owner = digits(ownerNumber);
  if (!owner) return false;

  const sender = digits(jid);
  return sender !== '' && sender === owner;
}

module.exports = { digits, isAllowedSender };
