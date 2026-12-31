<img src="assets/banner.webp" alt="PitBell banner" width="100%">

<p align="center">
  <img src="assets/icon.webp" alt="PitBell icon" width="128">
</p>

<h1 align="center">PitBell</h1>

<p align="center">Get Discord reminders 1–30 minutes before the Hypixel Pit events you choose.</p>

<p align="center">
  <a href="#quick-start">Quick start</a> · <a href="#commands">Commands</a> · <a href="#self-hosting">Self-hosting</a> · <a href="#configuration">Configuration</a> · <a href="#development">Development</a>
</p>

## Quick start

If PitBell is already in your server, run `/pit upcoming` to see the schedule in your local time.

| Where you want reminders | What to do |
| --- | --- |
| Server channel | With **Manage Server**, run `/pit setup channel:#pit-events minutes:5` in your server. Choose your own channel and lead time. |
| Direct message | Run `/pit dm` in the server or `/pit setup` in a DM with PitBell. |

Select events in the panel. **Minor**, **Major**, and **All** select groups. **Clear** removes your selections. **Pause** and **Resume** keep them intact.

Server and DM settings are independent. The panel expires after 15 minutes by default. Your settings stay saved. Run the setup command again to reopen the controls.

## Commands

| Command | Description |
| --- | --- |
| `/pit help` | Show server and DM setup instructions |
| `/pit setup [channel] [minutes]` | Create or refresh the current setup panel |
| `/pit dm [minutes]` | Create or refresh your personal DM setup |
| `/pit upcoming [count]` | Show upcoming Pit events |
| `/pit status` | Show the current setup status |
| `/pit minutes value:5` | Change reminder lead time |
| `/pit pause` | Pause notifications without deleting settings |
| `/pit resume` | Resume notifications |
| `/pit reset` | Delete the current setup |

In a server, `/pit setup`, `/pit minutes`, `/pit pause`, `/pit resume`, and `/pit reset` require **Manage Server**. `/pit help`, `/pit dm`, `/pit upcoming`, and `/pit status` can be used without changing server configuration.

### Supported events

| Minor | Major |
| --- | --- |
| 🧮 Quick Maths | 🏳️ Squads |
| 🐲 Dragon Egg | 🐻 Beast |
| 2️⃣ 2x Rewards | 🍕 Pizza |
| 📦 Care Package | 🥔 Rage Pit |
| 🪜 KOTL | 🏯 Spire |
| 👑 KOTH | 💸 Robbery |
| 💵 Auction | 🧱 Blockhead |
| 🍰 Giant Cake | 🎟️ Raffle |
| 🪙 All bounty | 🆚 Team Deathmatch |

## Self-hosting

### Requirements

Use Node.js 20 or later with npm. CI runs on Node.js 22.

### 1. Set up Discord

Create a bot in the [Discord Developer Portal](https://discord.com/developers/applications). Enable **Guild Install** with the `bot` and `applications.commands` scopes. Grant **View Channels**, **Send Messages**, **Embed Links**, and **Read Message History**. No privileged gateway intents are required.

### 2. Install and configure

```bash
git clone https://github.com/Riyoway/PitBell.git
cd PitBell
npm ci
```

Copy `.env.example` to `.env` and fill in the following values. Keep the file private.

```dotenv
DISCORD_TOKEN=your_bot_token
DISCORD_CLIENT_ID=your_application_id
```

### 3. Start the bot

```bash
npm start
```

PitBell registers `/pit` globally for servers and bot DMs. Run `/pit help` to check that the commands are available.

## Configuration

Set these values in `.env` and restart the bot after changes.

| Variable | Default | Purpose |
| --- | --- | --- |
| `DISCORD_TOKEN` | Required | Authenticate the bot. |
| `DISCORD_CLIENT_ID` | Required | Register commands for your Discord application. |
| `PANEL_TIMEOUT_MINUTES` | `15` | Set how long panel controls stay active. |
| `STREAM_URL` | `https://www.twitch.tv/hypixel` | Set the link in the streaming presence for the current or next event. |

## Data and operation

PitBell creates `data/state.json` to store settings and prevent duplicate notifications. Keep this file across restarts and out of Git.

The bot reads the [public event schedule](https://raw.githubusercontent.com/BrookeAFK/brookeafk-api/main/events.js) used by [brookeafk.com](https://brookeafk.com/). If a refresh fails, PitBell keeps the last successful schedule in memory.

### Troubleshooting

If you cannot receive a private panel, allow DMs from the server and try `/pit dm` again. For other failures, match the **Error ID** in Discord with the same ID in the bot console.

## Development

Run the offline checks from the repository root after `npm ci`.

```bash
npm run check
npm test
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the development workflow.

## License

[MIT](LICENSE)
