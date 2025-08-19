const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('emojilist')
        .setDescription('Lists all the emojis in the server.'),
    async execute(interaction) {
        const emojiList = interaction.guild.emojis.cache.map(e => e.toString()).join(' ');
        if (!emojiList) {
            await interaction.reply('This server has no custom emojis.');
            return;
        }
        // Discord message character limit is 2000.
        if (emojiList.length > 2000) {
            // Simple truncation
            await interaction.reply(emojiList.substring(0, 1990) + '...');
        } else {
            await interaction.reply(emojiList);
        }
    },
};
