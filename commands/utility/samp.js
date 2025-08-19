const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const samp = require('samp-query');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('samp')
        .setDescription('Queries a San Andreas Multiplayer server.')
        .addStringOption(option => option.setName('ip').setDescription('The server IP address').setRequired(true))
        .addIntegerOption(option => option.setName('port').setDescription('The server port (default: 7777)')),
    async execute(interaction) {
        const ip = interaction.options.getString('ip');
        const port = interaction.options.getInteger('port') || 7777;

        const options = {
            host: ip,
            port: port,
        };

        try {
            await interaction.deferReply();

            samp(options, (error, response) => {
                if (error) {
                    console.error(error);
                    return interaction.editReply({ content: 'Could not query the server. Make sure the IP and port are correct.', ephemeral: true });
                }

                const embed = new EmbedBuilder()
                    .setColor('#FFD700')
                    .setTitle(response.hostname)
                    .addFields(
                        { name: 'Game Mode', value: response.gamemode, inline: true },
                        { name: 'Language', value: response.language, inline: true },
                        { name: 'Players', value: `${response.online}/${response.maxplayers}`, inline: true },
                        { name: 'Password', value: response.password ? 'Yes' : 'No', inline: true }
                    )
                    .setTimestamp();

                interaction.editReply({ embeds: [embed] });
            });

        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: 'An error occurred while querying the server.', ephemeral: true });
        }
    },
};
