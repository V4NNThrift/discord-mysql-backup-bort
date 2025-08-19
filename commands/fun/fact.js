const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fetch = require('node-fetch');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('fact')
        .setDescription('Provides a random fun fact.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();
            const response = await fetch('https://uselessfacts.jsph.pl/random.json?language=en');
            const data = await response.json();

            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('Random Fact')
                .setDescription(data.text);

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: 'Could not fetch a fact.' });
        }
    },
};
