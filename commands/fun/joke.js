const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fetch = require('node-fetch');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('joke')
        .setDescription('Tells a random joke.'),
    async execute(interaction) {
        const url = 'https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=single';
        try {
            await interaction.deferReply();
            const response = await fetch(url);
            const data = await response.json();

            if (data.error) {
                return interaction.editReply({ content: 'Could not fetch a joke.' });
            }

            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle(data.category)
                .setDescription(data.joke);

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: 'Could not fetch a joke.' });
        }
    },
};
