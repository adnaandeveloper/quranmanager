
const { SlashCommandBuilder } = require('discord.js');
module.exports = {
  data: new SlashCommandBuilder()
    .setName('exam-add')
    .setDescription('Add exam / journal entry for student')
    .addIntegerOption(o=>o.setName('student_id').setDescription('Student ID').setRequired(true))
    .addStringOption(o=>o.setName('subject').setDescription('e.g. Tajweed, Juz 30, Surah Yasin').setRequired(true))
    .addStringOption(o=>o.setName('result').setDescription('e.g. Mumtaz, 90%, Passed, Needs revision').setRequired(true))
    .addStringOption(o=>o.setName('notes').setDescription('Notes').setRequired(false)),
  async execute(interaction, prisma){
    await interaction.deferReply();
    const studentId = interaction.options.getInteger('student_id');
    const subject = interaction.options.getString('subject');
    const result = interaction.options.getString('result');
    const notes = interaction.options.getString('notes');
    const student = await prisma.student.findUnique({ where:{id:studentId} });
    if(!student) return interaction.editReply('Student not found');
    await prisma.exam.create({ data:{ studentId, subject, result, notes } });
    await interaction.editReply(`✅ Exam added for **${student.name}**: **${subject}** - ${result}`);
  }
};
