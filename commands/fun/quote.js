const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fetch = require('node-fetch');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('quote')
        .setDescription('Provides a random inspirational quote.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();
            const response = await fetch('https://api.quotable.io/random');
            const data = await response.json();

            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('Quote')
                .setDescription(`"${data.content}"\n\n- ${data.author}`);

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: 'Could not fetch a quote.' });
        }
    },
};
