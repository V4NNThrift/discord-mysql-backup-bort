const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('source')
        .setDescription('Replies with the link to the bot\'s source code.'),
    async execute(interaction) {
        await interaction.reply('You can find my source code here: https://github.com/chrinxcoding/discord-mysql-backup-bot');
    },
};
