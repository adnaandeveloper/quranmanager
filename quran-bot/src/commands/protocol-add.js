
const { SlashCommandBuilder } = require('discord.js');
module.exports = {
  data: new SlashCommandBuilder()
    .setName('protocol-add')
    .setDescription('Add protocol / note about student')
    .addIntegerOption(o=>o.setName('student_id').setDescription('Student ID').setRequired(true))
    .addStringOption(o=>o.setName('note').setDescription('Note / behavior / protocol').setRequired(true)),
  async execute(interaction, prisma){
    await interaction.deferReply();
    const studentId = interaction.options.getInteger('student_id');
    const note = interaction.options.getString('note');
    const student = await prisma.student.findUnique({ where:{id:studentId} });
    if(!student) return interaction.editReply('Student not found');
    await prisma.protocol.create({ data:{ studentId, note } });
    await interaction.editReply(`📝 Protocol added for **${student.name}**: ${note}`);
  }
};
