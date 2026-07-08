
const { SlashCommandBuilder } = require('discord.js');
module.exports = {
  data: new SlashCommandBuilder()
    .setName('student-link')
    .setDescription('Link Discord user to student so they can use /my-progress')
    .addIntegerOption(o=>o.setName('student_id').setDescription('Student ID').setRequired(true))
    .addUserOption(o=>o.setName('discord_user').setDescription('Discord user').setRequired(true)),
  async execute(interaction, prisma){
    await interaction.deferReply();
    const id = interaction.options.getInteger('student_id');
    const user = interaction.options.getUser('discord_user');
    const updated = await prisma.student.update({ where:{id}, data:{ discordId: user.id } });
    await interaction.editReply(`✅ Linked **${updated.name}** to ${user} - they can now use /my-progress`);
  }
};
