
const { SlashCommandBuilder } = require('discord.js');
module.exports = {
  data: new SlashCommandBuilder()
    .setName('reading-update')
    .setDescription('Update reading level for students learning to read')
    .addIntegerOption(o=>o.setName('student_id').setDescription('Student ID').setRequired(true))
    .addStringOption(o=>o.setName('level').setDescription('e.g. Alif Ba Ta finished, Qaida Level 3, Juz Amma reading').setRequired(true)),
  async execute(interaction, prisma){
    await interaction.deferReply();
    const id = interaction.options.getInteger('student_id');
    const level = interaction.options.getString('level');
    const student = await prisma.student.update({ where:{id}, data:{ readingLevel: level, status:'READING' } });
    await interaction.editReply(`📖 Updated **${student.name}** reading level to: **${level}**`);
  }
};
