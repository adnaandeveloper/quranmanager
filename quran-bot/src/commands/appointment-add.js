
const { SlashCommandBuilder } = require('discord.js');
module.exports = {
  data: new SlashCommandBuilder()
    .setName('appointment-add')
    .setDescription('Add appointment with student')
    .addIntegerOption(o=>o.setName('student_id').setDescription('Student ID').setRequired(true))
    .addStringOption(o=>o.setName('date').setDescription('YYYY-MM-DD').setRequired(true))
    .addStringOption(o=>o.setName('time').setDescription('HH:MM e.g. 15:00').setRequired(true))
    .addStringOption(o=>o.setName('notes').setDescription('Purpose / notes').setRequired(false)),
  async execute(interaction, prisma){
    await interaction.deferReply();
    const studentId = interaction.options.getInteger('student_id');
    const date = interaction.options.getString('date');
    const time = interaction.options.getString('time');
    const notes = interaction.options.getString('notes');
    const student = await prisma.student.findUnique({ where:{id:studentId} });
    if(!student) return interaction.editReply('Student not found');
    await prisma.appointment.create({ data:{ studentId, date, time, notes } });
    await interaction.editReply(`📅 Appointment set for **${student.name}** on **${date} at ${time}** ${notes ? '- '+notes : ''}`);
  }
};
