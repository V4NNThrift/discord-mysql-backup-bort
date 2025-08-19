const { SlashCommandBuilder } = require('discord.js');
const fetch = require('node-fetch');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('shorten')
        .setDescription('Shortens a URL using is.gd.')
        .addStringOption(option => option.setName('url').setDescription('The URL to shorten').setRequired(true)),
    async execute(interaction) {
        const longUrl = interaction.options.getString('url');

        // Basic URL validation
        try {
            new URL(longUrl);
        } catch (error) {
            return interaction.reply({ content: 'Please provide a valid URL.', ephemeral: true });
        }

        const apiUrl = `https://is.gd/create.php?format=json&url=${encodeURIComponent(longUrl)}`;

        try {
            await interaction.deferReply({ ephemeral: true });

            const response = await fetch(apiUrl);
            const data = await response.json();

            if (data.errorcode) {
                return interaction.editReply({ content: `Failed to shorten URL. Error: ${data.errormessage}` });
            }

            await interaction.editReply({ content: `Shortened URL: ${data.shorturl}` });

        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: 'An error occurred while shortening the URL.' });
        }
    },
};
