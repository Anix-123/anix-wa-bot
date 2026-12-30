# Anix WA Bot

[![Node.js 18+](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)](#)
[![Licence : MIT](https://img.shields.io/badge/licence-MIT-green)](LICENSE)
[![Dernier commit](https://img.shields.io/github/last-commit/Anix-123/anix-wa-bot?label=mise%20%C3%A0%20jour)](https://github.com/Anix-123/anix-wa-bot/commits/main)

A small WhatsApp bot, written and maintained by me. This repository holds my own code.

## What the bot does

- Connects to WhatsApp with a QR code.
- Answers simple commands with the `!` prefix.
- Answers only your number (the owner number).

## Commands

| Command | Action |
| --- | --- |
| `!help` | Show the command list |
| `!ping` | Check that the bot is online |
| `!owner` | Show the owner contact |

## Install

You need Node.js 18 or newer.

1. Clone the repository:

   ```bash
   git clone https://github.com/Anix-123/anix-wa-bot.git
   cd anix-wa-bot
   ```

2. Install the packages:

   ```bash
   npm install
   ```

3. Copy the settings file and change the values:

   ```bash
   cp .env.example .env
   ```

4. Start the bot:

   ```bash
   npm start
   ```

5. Scan the QR code: open WhatsApp on your phone, then **Linked devices**, then **Link a device**.

## Settings

The `.env` file holds the settings:

- `BOT_NAME`: the name in the help message.
- `PREFIX`: the character before a command. Default is `!`.
- `OWNER_NUMBER`: your number with the country code, without `+`. The bot answers only this number. If it is empty, the bot answers no one.
- `SESSION_PATH`: the folder for the login keys. Default is `auth`.
- `LOG_LEVEL`: the log detail. Default is `silent`.

## Test

Run the tests without WhatsApp:

```bash
npm test
```

The tests check the three commands and the owner number filter. They do not use the network and they do not need a phone.

## Add a command

Open `src/commands.js`. Add a function to the `commands` object. The function returns the reply text. `!help` shows the new command when you add it to the list.

## Safety rules

- Keep secrets out of the repository. The `.env` file and the `auth` folder are ignored by Git.
- Never share the contents of the `auth` folder. These keys control your WhatsApp account.
- Do not send spam or bulk messages. Follow the WhatsApp Terms of Service and the GitHub Terms of Service.
- This project uses an unofficial WhatsApp library. WhatsApp can block a number that uses it. Use a test number first.

## Status

The code is new. The tests are not run yet. The bot is not tested on a phone yet.

## License

MIT.
