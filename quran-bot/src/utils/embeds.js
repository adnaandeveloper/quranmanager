
const { EmbedBuilder } = require('discord.js');
function studentEmbed(student, memorizedCount){
  const isReading = student.status === 'READING';
  const percent = isReading ? 0 : Math.round((memorizedCount/114)*100);
  const bar = isReading ? (student.readingLevel || 'Beginner') : `${'█'.repeat(Math.floor(percent/10))}${'░'.repeat(10-Math.floor(percent/10))} ${percent}%`;
  return new EmbedBuilder()
    .setColor(isReading ? 0x3498db : 0x2ecc71)
    .setTitle(`📚 ${student.name}`)
    .setDescription(student.notes || 'No protocol notes')
    .addFields(
      { name: 'Status', value: isReading ? `📖 Reading - ${student.readingLevel || 'Beginner'}` : '🧠 Memorizing Quran', inline: true },
      { name: 'Progress', value: isReading ? student.readingLevel || 'Qaida' : `${memorizedCount}/114 Surahs`, inline: true },
      { name: 'Percent', value: bar, inline: false },
      { name: 'Discord', value: student.discordId ? `<@${student.discordId}>` : 'Not linked', inline: true },
      { name: 'Exams', value: `${student.exams?.length || 0}`, inline: true },
      { name: 'Appointments', value: `${student.appointments?.length || 0}`, inline: true }
    ).setTimestamp();
}
module.exports = { studentEmbed };
