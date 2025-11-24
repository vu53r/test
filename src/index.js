// index.js
require('dotenv').config();
const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// لا تضع التوكن هنا — احصل عليه من process.env
const TOKEN = process.env.TOKEN;

// القيم اللي إنت بعتها
const TARGET_CHANNEL = process.env.TARGET_CHANNEL;
const OUTPUT_CHANNEL = process.env.OUTPUT_CHANNEL;

// الصور اللي طلبت استخدامها
const topIcon = "https://media.discordapp.net/attachments/995631067480469544/1371833820785147934/ph.gif";
const bottomBanner = "https://media.discordapp.net/attachments/995631067480469544/1138948335416381560/loading.gif";

client.on('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
  try {
    if (message.author.bot) return;
    if (message.channel.id !== TARGET_CHANNEL) return;

    const link = message.content.trim();
    if (!link) return;

    await message.delete().catch(() => {});

    const divider = "▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬";

    const embed = new EmbedBuilder()
      .setColor(0xEE7208)
      .setTitle("LIVE NOW!")
      .setDescription(divider)
      .setThumbnail(topIcon)
      .addFields({
        name: '\u200b',
        value: `${message.author} **Is Currently Livestreaming!**\n[Click here to watch the stream](${link})`
      })
      .setImage(bottomBanner)
      .setTimestamp();

    const out = message.guild.channels.cache.get(OUTPUT_CHANNEL);
    if (out) {
      await out.send("|| @everyone ||");
      await out.send({ embeds: [embed] });
    }
  } catch (err) {
    console.error('Error handling message:', err);
  }
});

client.login(TOKEN);
