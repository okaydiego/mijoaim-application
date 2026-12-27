const express = require("express");
const rateLimit = require("express-rate-limit");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL;

app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

const submitLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many submissions. Please try again later." }
});

const clean = (value, max = 900) =>
  String(value ?? "").trim().slice(0, max) || "Not provided";

app.post("/api/applications", submitLimiter, async (req, res) => {
  if (!WEBHOOK_URL || !WEBHOOK_URL.startsWith("https://discord.com/api/webhooks/")) {
    return res.status(503).json({ error: "Applications are not configured yet. Please contact the MIJOAIM team." });
  }

  const body = req.body || {};
  const discord = clean(body.discord, 100);
  const ign = clean(body.ign, 100);
  const reason = clean(body.reason, 900);
  const goals = clean(body.goals, 900);

  if (discord === "Not provided" || ign === "Not provided" ||
      reason === "Not provided" || goals === "Not provided") {
    return res.status(400).json({ error: "Please complete all required fields." });
  }

  const fields = [
    { name: "Discord username", value: discord, inline: true },
    { name: "In-game name", value: ign, inline: true },
    { name: "Age", value: clean(body.age, 30), inline: true },
    { name: "Main game", value: clean(body.game, 100), inline: true },
    { name: "Competitive experience", value: clean(body.experience, 200), inline: true },
    { name: "Current rank / skill level", value: clean(body.rank, 150), inline: true },
    { name: "Aim trainer", value: clean(body.trainer, 100), inline: true },
    { name: "Personal bests / notable scores", value: clean(body.scores, 900), inline: false },
    { name: "Why do you want to join MIJOAIM?", value: reason, inline: false },
    { name: "Aiming goals", value: goals, inline: false },
    { name: "Gameplay / profile links", value: clean(body.links, 500), inline: false },
    { name: "Additional information", value: clean(body.extra, 700), inline: false }
  ];

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: "MIJOAIM Applications",
        allowed_mentions: { parse: [] },
        embeds: [{
          title: "New MIJOAIM Membership Application",
          color: 0x8b5cf6,
          fields,
          footer: { text: "MIJOAIM • Recruitment" },
          timestamp: new Date().toISOString()
        }]
      })
    });

    if (!response.ok) {
      console.error("Discord webhook returned", response.status);
      return res.status(502).json({ error: "Discord could not receive the application. Please try again later." });
    }

    return res.json({ success: true });
  } catch (error) {
    console.error("Application submission failed:", error.message);
    return res.status(502).json({ error: "Could not submit your application. Please try again later." });
  }
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => console.log(`MIJOAIM application site running on port ${PORT}`));
