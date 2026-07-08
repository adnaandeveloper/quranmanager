
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
module.exports = {
  data: new SlashCommandBuilder().setName('student-list').setDescription('List all students'),
  async execute(interaction, prisma){
    await interaction.deferReply();
    const students = await prisma.student.findMany({ include: { surahs: true } });
    if(!students.length) return interaction.editReply('No students yet. Use /student-add');
    const desc = students.map(s=>{
      const count = s.surahs.filter(x=>x.status==='MEMORIZED').length;
      const pct = s.status==='READING' ? s.readingLevel || 'READING' : `${Math.round(count/114*100)}% (${count}/114)`;
      return `**${s.id}. ${s.name}** - ${s.status} - ${pct} ${s.discordId ? `<@${s.discordId}>` : ''}`;
    }).join('\n');
    const embed = new EmbedBuilder().setTitle('📚 All Students').setDescription(desc).setColor(0x2ecc71);
    await interaction.editReply({ embeds: [embed] });
  }
};
