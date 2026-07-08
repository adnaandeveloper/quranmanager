
const { SlashCommandBuilder } = require('discord.js');
module.exports = {
  data: new SlashCommandBuilder()
    .setName('student-add')
    .setDescription('Add a new student')
    .addStringOption(o=>o.setName('name').setDescription('Student full name').setRequired(true))
    .addStringOption(o=>o.setName('status').setDescription('READING or MEMORIZING').setRequired(true).addChoices({name:'Learning to read', value:'READING'},{name:'Memorizing Quran', value:'MEMORIZING'}))
    .addStringOption(o=>o.setName('reading_level').setDescription('If READING: e.g. Qaida, Alif Ba Ta, Level 2').setRequired(false))
    .addUserOption(o=>o.setName('discord_user').setDescription('Link Discord user').setRequired(false))
    .addStringOption(o=>o.setName('notes').setDescription('Initial protocol/notes').setRequired(false)),
  async execute(interaction, prisma){
    await interaction.deferReply();
    const name = interaction.options.getString('name');
    const status = interaction.options.getString('status');
    const readingLevel = interaction.options.getString('reading_level');
    const discordUser = interaction.options.getUser('discord_user');
    const notes = interaction.options.getString('notes');
    const student = await prisma.student.create({
      data: { name, status, readingLevel, discordId: discordUser?.id || null, notes }
    });
    await interaction.editReply(`✅ Student **${student.name}** added (ID: ${student.id}) - Status: ${status}${discordUser ? ` Linked: ${discordUser}` : ''}`);
  }
};
