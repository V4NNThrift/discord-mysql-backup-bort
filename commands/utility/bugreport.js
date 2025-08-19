const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('bugreport')
        .setDescription('Report a bug with the bot.')
        .addStringOption(option => option.setName('report').setDescription('The bug you are reporting').setRequired(true)),
    async execute(interaction) {
        const report = interaction.options.getString('report');
        console.log(`Bug report from ${interaction.user.username}: ${report}`);
        await interaction.reply({ content: 'Thank you for your bug report! It has been logged.', ephemeral: true });
    },
};
