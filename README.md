# Discord Utility & Moderation Bot (formerly MySQL Backup Bot)

This is a multi-purpose Discord bot featuring database backup, server moderation, utility, information, and fun commands.

## Installation

```bash
# Clone the repository
git clone https://github.com/chrinxcoding/discord-mysql-backup-bot.git
cd discord-mysql-backup-bot

# Install dependencies
npm i

# Create a backups directory for the database backup command
mkdir backups
```

## Configuration

Update the values in `config/default.json` with your own settings.

### General
| Variable       | Description                                                              |
| :------------- | :----------------------------------------------------------------------- |
| `cronjob`      | Cron pattern for scheduled backups (default is once every hour).         |
| `delete_backups` | Delete backups older than 7 days from server (default is true).          |

### MySQL
| Variable       | Description                                                              |
| :------------- | :----------------------------------------------------------------------- |
| `host`         | IP address of your MySQL server.                                         |
| `username`     | Username of your MySQL user.                                             |
| `database`     | Name of your MySQL database.                                             |
| `password`     | Password of your MySQL user.                                             |

### Discord
| Variable       | Description                                                              |
| :------------- | :----------------------------------------------------------------------- |
| `token`        | Your Discord bot token.                                                  |
| `clientId`     | Your bot's client ID.                                                    |
| `guildId`      | The ID of the server where you want to deploy the commands.              |
| `channelid`    | Channel ID for database backups.                                         |
| `modLogChannelId`| Channel ID for moderation logs (e.g., for `/warn`).                    |
| `ownerId`      | The Discord ID of the bot owner.                                         |
| `servername`   | Name of your server (used in embeds).                                    |
| `servericon`   | Icon URL of your server (used in embeds).                                |
| `bot_activity` | The activity status for the bot.                                         |

### API Keys
Some commands require third-party API keys.
| Variable       | Description                                                              |
| :------------- | :----------------------------------------------------------------------- |
| `weather`      | API key for OpenWeatherMap.                                              |
| `steam`        | API key for Steam.                                                       |
| `github`       | GitHub token to avoid rate limits.                                       |
| `pastebin`     | API key for your chosen pastebin service (if required).                  |
| `coingecko`    | API key for CoinGecko (optional, for non-public endpoints).              |


## Usage

1.  **Deploy Commands**

    Run the following command to register the slash commands with your server. You only need to do this once, or when you change the commands.

    ```bash
    npm run deploy
    ```

2.  **Start the Bot**

    ```bash
    npm start
    ```

## Commands

### ℹ️ Information (10)
- `/help`: Lists all available commands.
- `/userinfo`: Provides information about a user.
- `/serverinfo`: Provides information about the server.
- `/avatar`: Get a user's avatar.
- `/roleinfo`: Provides information about a role.
- `/channelinfo`: Provides information about a channel.
- `/botinfo`: Provides information about the bot.
- `/membercount`: Shows the total number of members in the server.
- `/emojilist`: Lists all the emojis in the server.
- `/rolemembers`: Lists all members with a specific role.

### 🛠️ Utility (16)
- `/backup`: Creates a backup of the database.
- `/ping`: Replies with Pong!
- `/poll`: Creates a poll.
- `/timer`: Sets a timer.
- `/source`: Replies with the link to the bot's source code.
- `/calculate`: Evaluates a mathematical expression.
- `/qr`: Generates a QR code from text.
- `/suggest`: Make a suggestion for the server.
- `/bugreport`: Report a bug with the bot.
- `/create-embed`: Creates a custom embed message.
- `/weather`: Gets the current weather for a city.
- `/urban`: Searches Urban Dictionary for a term.
- `/github`: Gets information about a GitHub repository.
- `/crypto`: Gets the current price of a cryptocurrency.
- `/pastebin`: Uploads text to Paste.gg.
- `/shorten`: Shortens a URL using is.gd.
- `/samp`: Queries a San Andreas Multiplayer server.

### 😂 Fun (15)
- `/8ball`: Ask the magic 8-ball a question.
- `/coinflip`: Flips a coin.
- `/roll`: Rolls a dice.
- `/say`: Repeats a message (requires permissions).
- `/cat`: Sends a random cat picture.
- `/dog`: Sends a random dog picture.
- `/meme`: Sends a random meme.
- `/joke`: Tells a random joke.
- `/quote`: Provides a random inspirational quote.
- `/fact`: Provides a random fun fact.
- `/rps`: Play Rock, Paper, Scissors with the bot.
- `/howgay`: Calculates how gay a user is.
- `/ship`: Ships two users together.
- `/ascii`: Converts text to ASCII art.
- `/roast`: Roasts a user.

### 🛡️ Moderation (9)
- `/kick`: Kicks a user from the server.
- `/ban`: Bans a user from the server.
- `/unban`: Unbans a user from the server.
- `/clear`: Deletes a specified number of messages.
- `/mute`: Mutes a user for a specified duration.
- `/unmute`: Unmutes a user.
- `/warn`: Warns a user and logs the warning.
- `/lock`: Locks a text channel.
- `/unlock`: Unlocks a text channel.
