
const { SlashCommandBuilder } = require('discord.js');
module.exports = {
  data: new SlashCommandBuilder()
    .setName('surah-add')
    .setDescription('Add/Update surah progress for student')
    .addIntegerOption(o=>o.setName('student_id').setDescription('Student ID').setRequired(true))
    .addIntegerOption(o=>o.setName('surah_number').setDescription('Surah number 1-114').setRequired(true).setMinValue(1).setMaxValue(114))
    .addStringOption(o=>o.setName('status').setDescription('Status').setRequired(true).addChoices({name:'Memorized ✅',value:'MEMORIZED'},{name:'Reading 📖',value:'READING'},{name:'Revision 🔄',value:'REVISION'})),
  async execute(interaction, prisma){
    await interaction.deferReply();
    const studentId = interaction.options.getInteger('student_id');
    const surahId = interaction.options.getInteger('surah_number');
    const status = interaction.options.getString('status');
    const surah = await prisma.surah.findUnique({ where:{id:surahId} });
    if(!surah) return interaction.editReply('Surah not found, run seed');
    const student = await prisma.student.findUnique({ where:{id:studentId} });
    if(!student) return interaction.editReply('Student not found');

    await prisma.studentSurah.upsert({
      where:{ studentId_surahId:{ studentId, surahId } },
      update:{ status },
      create:{ studentId, surahId, status }
    });

    const totalMemorized = await prisma.studentSurah.count({ where:{ studentId, status:'MEMORIZED' } });
    const percent = Math.round(totalMemorized/114*100);
    const remaining = 114 - totalMemorized;

    await interaction.editReply(`✅ **${student.name}** - ${surah.name} (${surah.arabicName}) set to **${status}**\nProgress: ${totalMemorized}/114 (${percent}%) - ${remaining} remaining`);
  }
};
