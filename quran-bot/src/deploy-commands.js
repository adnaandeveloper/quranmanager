
require('dotenv').config();
const { REST, Routes } = require('discord.js');
const fs = require('fs'); const path = require('path');
const commands = [];
for(const file of fs.readdirSync(path.join(__dirname,'commands')).filter(f=>f.endsWith('.js'))){
  const cmd = require(path.join(__dirname,'commands',file));
  if(cmd.data) commands.push(cmd.data.toJSON());
}
const rest = new REST().setToken(process.env.DISCORD_TOKEN);
(async()=>{
  try{
    console.log(`Deploying ${commands.length} commands...`);
    if(process.env.GUILD_ID){
      await rest.put(Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID), {body: commands});
      console.log('Guild commands deployed');
    }else{
      await rest.put(Routes.applicationCommands(process.env.CLIENT_ID), {body: commands});
      console.log('Global commands deployed');
    }
  }catch(e){ console.error(e); }
})();
