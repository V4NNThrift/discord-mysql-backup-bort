const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fetch = require('node-fetch');
const config = require('config');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('github')
        .setDescription('Gets information about a GitHub repository.')
        .addStringOption(option => option.setName('owner').setDescription('The repository owner').setRequired(true))
        .addStringOption(option => option.setName('repository').setDescription('The repository name').setRequired(true)),
    async execute(interaction) {
        const owner = interaction.options.getString('owner');
        const repo = interaction.options.getString('repository');
        const token = config.get('apiKeys.github');

        const url = `https://api.github.com/repos/${owner}/${repo}`;
        const options = {};
        if (token) {
            options.headers = { 'Authorization': `token ${token}` };
        }

        try {
            await interaction.deferReply();

            const response = await fetch(url, options);
            const data = await response.json();

            if (response.status === 404) {
                return interaction.editReply({ content: 'Repository not found.', ephemeral: true });
            }
            if (!response.ok) {
                return interaction.editReply({ content: 'Could not retrieve repository data.', ephemeral: true });
            }

            const embed = new EmbedBuilder()
                .setColor('#000000')
                .setTitle(data.full_name)
                .setURL(data.html_url)
                .setDescription(data.description || 'No description provided.')
                .setThumbnail(data.owner.avatar_url)
                .addFields(
                    { name: 'Language', value: data.language || 'N/A', inline: true },
                    { name: 'Stars', value: data.stargazers_count.toString(), inline: true },
                    { name: 'Forks', value: data.forks_count.toString(), inline: true },
                    { name: 'Open Issues', value: data.open_issues_count.toString(), inline: true },
                    { name: 'License', value: data.license ? data.license.name : 'None', inline: true },
                    { name: 'Created', value: `<t:${Math.floor(new Date(data.created_at) / 1000)}:R>`, inline: true },
                )
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: 'An error occurred while fetching repository data.', ephemeral: true });
        }
    },
};
