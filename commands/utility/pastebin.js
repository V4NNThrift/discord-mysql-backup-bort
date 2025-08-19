const { SlashCommandBuilder } = require('discord.js');
const fetch = require('node-fetch');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('pastebin')
        .setDescription('Uploads text to Paste.gg.')
        .addStringOption(option => option.setName('content').setDescription('The text content to upload').setRequired(true))
        .addStringOption(option => option.setName('filename').setDescription('The filename for the paste')),
    async execute(interaction) {
        const content = interaction.options.getString('content');
        const filename = interaction.options.getString('filename') || 'paste.txt';

        try {
            await interaction.deferReply({ ephemeral: true });

            const response = await fetch('https://api.paste.gg/v1/pastes', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    files: [{
                        name: filename,
                        content: {
                            format: 'text',
                            value: content,
                        },
                    }],
                }),
            });

            const data = await response.json();

            if (!response.ok || !data.result || !data.result.id) {
                console.error('Paste.gg API Error:', data);
                return interaction.editReply({ content: 'Failed to create paste.'});
            }

            const pasteUrl = `https://paste.gg/${data.result.id}`;
            await interaction.editReply({ content: `Your content has been uploaded: ${pasteUrl}` });

        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: 'An error occurred while creating the paste.' });
        }
    },
};
