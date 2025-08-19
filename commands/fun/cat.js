const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fetch = require('node-fetch');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('cat')
        .setDescription('Sends a random cat picture.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();
            const response = await fetch('https://api.thecatapi.com/v1/images/search');
            const [data] = await response.json();

            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('Meow!')
                .setImage(data.url)
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: 'Could not fetch a cat picture.' });
        }
    },
};
