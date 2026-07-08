
require('dotenv').config();
const { Client, GatewayIntentBits, Collection, Events } = require('discord.js');
const fs = require('fs');
const path = require('path');
const prisma = require('./utils/db');
const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent, GatewayIntentBits.GuildMembers]
});
client.commands = new Collection();
const commandsPath = path.join(__dirname, 'commands');
for(const file of fs.readdirSync(commandsPath).filter(f=>f.endsWith('.js'))){
  const cmd = require(path.join(commandsPath, file));
  if(cmd.data) client.commands.set(cmd.data.name, cmd);
}
client.once(Events.ClientReady, () => console.log(`✅ Ready as ${client.user.tag}`));
client.on(Events.InteractionCreate, async interaction => {
  if(!interaction.isChatInputCommand()) return;
  const command = client.commands.get(interaction.commandName);
  if(!command) return;
  try{ await command.execute(interaction, prisma); }
  catch(err){ console.error(err); const msg={content:'❌ '+err.message, ephemeral:true}; if(interaction.replied||interaction.deferred) await interaction.followUp(msg); else await interaction.reply(msg); }
});
client.login(process.env.DISCORD_TOKEN);
