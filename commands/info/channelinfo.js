const { SlashCommandBuilder, EmbedBuilder, ChannelType } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('channelinfo')
        .setDescription('Provides information about a channel.')
        .addChannelOption(option => option.setName('channel').setDescription('The channel to get info about').setRequired(true)),
    async execute(interaction) {
        const channel = interaction.options.getChannel('channel');

        const embed = new EmbedBuilder()
            .setColor('#0099ff')
            .setTitle(channel.name)
            .addFields(
                { name: 'ID', value: channel.id, inline: true },
                { name: 'Type', value: ChannelType[channel.type], inline: true },
                { name: 'Created', value: `<t:${parseInt(channel.createdTimestamp / 1000)}:R>`, inline: true },
                { name: 'Position', value: channel.position.toString(), inline: true }
            )
            .setTimestamp();

        if (channel.topic) {
            embed.setDescription(channel.topic);
        }

        await interaction.reply({ embeds: [embed] });
    },
};
