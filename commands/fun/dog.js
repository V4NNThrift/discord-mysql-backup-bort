const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fetch = require('node-fetch');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('dog')
        .setDescription('Sends a random dog picture.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();
            const response = await fetch('https://dog.ceo/api/breeds/image/random');
            const data = await response.json();

            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('Woof!')
                .setImage(data.message)
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: 'Could not fetch a dog picture.' });
        }
    },
};
