
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
module.exports = {
  data: new SlashCommandBuilder()
    .setName('surah-progress')
    .setDescription('Show surah progress with %')
    .addIntegerOption(o=>o.setName('student_id').setDescription('Student ID').setRequired(true)),
  async execute(interaction, prisma){
    await interaction.deferReply();
    const id = interaction.options.getInteger('student_id');
    const student = await prisma.student.findUnique({ where:{id}, include:{ surahs:{ include:{ surah:true } } } });
    if(!student) return interaction.editReply('Student not found');
    if(student.status==='READING'){
      return interaction.editReply(`📖 **${student.name}** is learning to read: **${student.readingLevel || 'Beginner'}**\nNot yet in hifz tracking.`);
    }
    const memorized = student.surahs.filter(s=>s.status==='MEMORIZED');
    const reading = student.surahs.filter(s=>s.status==='READING');
    const revision = student.surahs.filter(s=>s.status==='REVISION');
    const percent = Math.round(memorized.length/114*100);
    const bar = '█'.repeat(Math.floor(percent/10)) + '░'.repeat(10-Math.floor(percent/10));

    const embed = new EmbedBuilder()
      .setTitle(`📊 ${student.name} - Progress`)
      .setColor(0xf1c40f)
      .setDescription(`${bar} **${percent}%**\n\n✅ Memorized: ${memorized.length}/114\n📖 Reading: ${reading.length}\n🔄 Revision: ${revision.length}\n⬜ Remaining: ${114-memorized.length}`)
      .addFields(
        { name: '✅ Memorized Surahs', value: memorized.length ? memorized.map(m=>m.surah.name).join(', ').slice(0,1024) : 'None yet', inline:false },
        { name: '📖 Currently Reading', value: reading.length ? reading.map(m=>m.surah.name).join(', ') : 'None', inline:false }
      ).setTimestamp();

    await interaction.editReply({ embeds: [embed] });
  }
};
