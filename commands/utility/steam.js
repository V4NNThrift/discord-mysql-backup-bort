const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fetch = require('node-fetch');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('steam')
        .setDescription('Gets information about a game on Steam.')
        .addStringOption(option => option.setName('game').setDescription('The name of the game to search for').setRequired(true)),
    async execute(interaction) {
        const gameName = interaction.options.getString('game');

        try {
            await interaction.deferReply();

            // 1. Get App List to find appid
            const appListResponse = await fetch('https://api.steampowered.com/ISteamApps/GetAppList/v2/');
            const appListData = await appListResponse.json();
            const app = appListData.applist.apps.find(a => a.name.toLowerCase() === gameName.toLowerCase());

            if (!app) {
                return interaction.editReply({ content: `Game not found: "${gameName}". Try to be more specific.`, ephemeral: true });
            }

            const appId = app.appid;

            // 2. Get App Details
            const appDetailsUrl = `http://store.steampowered.com/api/appdetails?appids=${appId}`;
            const appDetailsResponse = await fetch(appDetailsUrl);
            const appDetailsData = await appDetailsResponse.json();

            const data = appDetailsData[appId].data;

            if (!data) {
                 return interaction.editReply({ content: 'Could not retrieve details for this game.', ephemeral: true });
            }

            const embed = new EmbedBuilder()
                .setColor('#1b2838') // Steam color
                .setTitle(data.name)
                .setURL(`https://store.steampowered.com/app/${appId}`)
                .setImage(data.header_image)
                .setDescription(data.short_description)
                .addFields(
                    { name: 'Price', value: data.is_free ? 'Free' : (data.price_overview ? data.price_overview.final_formatted : 'N/A'), inline: true },
                    { name: 'Developer', value: data.developers ? data.developers.join(', ') : 'N/A', inline: true },
                    { name: 'Publisher', value: data.publishers ? data.publishers.join(', ') : 'N/A', inline: true },
                    { name: 'Release Date', value: data.release_date.date, inline: true },
                    { name: 'Genres', value: data.genres ? data.genres.map(g => g.description).join(', ') : 'N/A', inline: false }
                )
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: 'An error occurred while fetching Steam data.' });
        }
    },
};
