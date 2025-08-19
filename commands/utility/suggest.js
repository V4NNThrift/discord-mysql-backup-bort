const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('suggest')
        .setDescription('Make a suggestion for the server.')
        .addStringOption(option => option.setName('suggestion').setDescription('Your suggestion').setRequired(true)),
    async execute(interaction) {
        const suggestion = interaction.options.getString('suggestion');

        const embed = new EmbedBuilder()
            .setColor('#0099ff')
            .setTitle('New Suggestion')
            .setAuthor({ name: interaction.user.username, iconURL: interaction.user.displayAvatarURL() })
            .setDescription(suggestion)
            .setTimestamp();

        // For now, just replies in the same channel. A better implementation
        // would send this to a dedicated suggestions channel.
        const message = await interaction.reply({ embeds: [embed], fetchReply: true });
        await message.react('👍');
        await message.react('👎');
    },
};
