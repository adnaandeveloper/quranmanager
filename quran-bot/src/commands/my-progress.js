
const { SlashCommandBuilder } = require('discord.js');
const { studentEmbed } = require('../utils/embeds');
module.exports = {
  data: new SlashCommandBuilder().setName('my-progress').setDescription('View your own progress (students)'),
  async execute(interaction, prisma){
    await interaction.deferReply({ ephemeral:true });
    const discordId = interaction.user.id;
    const student = await prisma.student.findUnique({
      where:{ discordId },
      include:{ surahs:{ include:{ surah:true } }, exams:{ orderBy:{date:'desc'}, take:5 }, appointments:{ orderBy:{date:'desc'}, take:5 }, protocols:{ orderBy:{createdAt:'desc'}, take:3 } }
    });
    if(!student) return interaction.editReply('❌ You are not linked to a student. Ask your teacher to use /student-link');
    const memorized = student.surahs.filter(s=>s.status==='MEMORIZED').length;
    const embed = studentEmbed(student, memorized);
    let extra = '';
    if(student.exams.length) extra += '\n**Your recent exams:**\n' + student.exams.map(e=> `• ${e.subject}: ${e.result}`).join('\n');
    if(student.appointments.length) extra += '\n\n**Your appointments:**\n' + student.appointments.map(a=> `• ${a.date} ${a.time} - ${a.notes||''}`).join('\n');
    await interaction.editReply({ embeds:[embed], content: extra || undefined });
  }
};
