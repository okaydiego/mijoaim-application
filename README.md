# MIJOAIM Application Website

A responsive recruitment form that sends completed applications to a Discord channel using an incoming webhook. The webhook URL stays on the server and is never exposed in the browser.

## 1. Create a Discord webhook

1. In your Discord server, open the private channel where applications should arrive.
2. Open **Edit Channel → Integrations → Webhooks**.
3. Create a webhook, give it a name such as `MIJOAIM Applications`, and copy its URL.
4. Keep the URL private. Anyone who has it can post messages to that channel.

## 2. Run locally

Install Node.js 18 or newer, then open a terminal in this project folder:

```bash
npm install
```

Set the webhook URL as an environment variable.

**Windows PowerShell:**
```powershell
$env:DISCORD_WEBHOOK_URL="PASTE_YOUR_WEBHOOK_URL_HERE"
npm start
```

**macOS / Linux:**
```bash
DISCORD_WEBHOOK_URL="PASTE_YOUR_WEBHOOK_URL_HERE" npm start
```

Open http://localhost:3000 to test the site. Submit a test application and check the private Discord channel.

## 3. Put it online

Deploy this project to a Node.js hosting provider that supports environment variables (for example, Render or Railway).

- Build command: `npm install`
- Start command: `npm start`
- Add an environment variable named `DISCORD_WEBHOOK_URL` with your webhook URL.
- Deploy the project and use the public URL provided by your host.

Do not put the webhook URL in `public/index.html`, commit it to Git, or share it with applicants. If it is ever exposed, regenerate the webhook in Discord.

## Notes

- The server rate-limits submissions to reduce spam.
- Required fields: Discord username, in-game name, reason for joining, and aiming goals.
- The application form is responsive for desktop and mobile.
- This project does not store applications in a database; it forwards them to your Discord channel.


## Easier Render deployment with Blueprint

This project includes `render.yaml` for Render Blueprint deployment.

1. Upload this project to a GitHub repository.
2. In Render, choose **New → Blueprint** and connect that repository.
3. Render reads `render.yaml` and prompts you for `DISCORD_WEBHOOK_URL`.
4. Paste the Discord webhook URL into Render's environment-variable prompt (not into the website files or chat).
5. Deploy. Render provides the public website URL when the service is live.
