const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fetch = require('node-fetch');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('meme')
        .setDescription('Sends a random meme.')
        .addStringOption(option => option.setName('subreddit').setDescription('A specific subreddit to get a meme from')),
    async execute(interaction) {
        const subreddit = interaction.options.getString('subreddit') || '';
        const url = `https://meme-api.com/gimme/${subreddit}`;

        try {
            await interaction.deferReply();
            const response = await fetch(url);
            const data = await response.json();

            if (data.nsfw || data.spoiler) {
                // If the first meme is NSFW/spoiler, just try one more time from a default safe subreddit
                const safeResponse = await fetch('https://meme-api.com/gimme/wholesomememes');
                const safeData = await safeResponse.json();
                const embed = new EmbedBuilder()
                    .setColor('#0099ff')
                    .setTitle(safeData.title)
                    .setURL(safeData.postLink)
                    .setImage(safeData.url)
                    .setFooter({ text: `From r/${safeData.subreddit} | 👍 ${safeData.ups}` });
                return interaction.editReply({ embeds: [embed] });
            }

            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle(data.title)
                .setURL(data.postLink)
                .setImage(data.url)
                .setFooter({ text: `From r/${data.subreddit} | 👍 ${data.ups}` });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: 'Could not fetch a meme.' });
        }
    },
};
