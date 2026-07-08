
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
module.exports = {
  data: new SlashCommandBuilder()
    .setName('appointment-list')
    .setDescription('List appointments')
    .addIntegerOption(o=>o.setName('student_id').setDescription('Student ID (leave empty for all)').setRequired(false)),
  async execute(interaction, prisma){
    await interaction.deferReply();
    const studentId = interaction.options.getInteger('student_id');
    const where = studentId ? { studentId } : {};
    const apps = await prisma.appointment.findMany({ where, include:{ student:true }, orderBy:[{date:'asc'},{time:'asc'}], take:20 });
    if(!apps.length) return interaction.editReply('No appointments');
    const desc = apps.map(a=> `**${a.date} ${a.time}** - ${a.student.name} - ${a.notes||''}`).join('\n');
    const embed = new EmbedBuilder().setTitle('📅 Appointments').setDescription(desc).setColor(0x3498db);
    await interaction.editReply({ embeds:[embed] });
  }
};
