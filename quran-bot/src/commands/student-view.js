
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { studentEmbed } = require('../utils/embeds');
module.exports = {
  data: new SlashCommandBuilder()
    .setName('student-view')
    .setDescription('View full student profile')
    .addIntegerOption(o=>o.setName('student_id').setDescription('Student ID').setRequired(true)),
  async execute(interaction, prisma){
    await interaction.deferReply();
    const id = interaction.options.getInteger('student_id');
    const student = await prisma.student.findUnique({
      where:{id},
      include:{ surahs:{ include:{ surah:true } }, exams:{ orderBy:{date:'desc'} }, appointments:{ orderBy:{date:'desc'} }, protocols:{ orderBy:{createdAt:'desc'} } }
    });
    if(!student) return interaction.editReply('Student not found');
    const memorized = student.surahs.filter(s=>s.status==='MEMORIZED');
    const embed = studentEmbed(student, memorized.length);

    let extra = '';
    if(student.surahs.length){
      extra += '\n**Surahs:**\n' + student.surahs.map(ss=> `${ss.surah.name} (${ss.surah.arabicName}) - ${ss.status}`).slice(0,10).join('\n');
      if(student.surahs.length>10) extra += `\n...and ${student.surahs.length-10} more`;
    }
    if(student.exams.length){
      extra += '\n\n**Exams:**\n' + student.exams.slice(0,5).map(e=> `• ${e.subject}: ${e.result} (${e.date.toISOString().split('T')[0]})`).join('\n');
    }
    if(student.appointments.length){
      extra += '\n\n**Appointments:**\n' + student.appointments.slice(0,5).map(a=> `• ${a.date} ${a.time} - ${a.notes||''}`).join('\n');
    }
    if(student.protocols.length){
      extra += '\n\n**Protocol:**\n' + student.protocols.slice(0,3).map(p=> `• ${p.note} (${p.createdAt.toISOString().split('T')[0]})`).join('\n');
    }

    await interaction.editReply({ embeds: [embed], content: extra || undefined });
  }
};
