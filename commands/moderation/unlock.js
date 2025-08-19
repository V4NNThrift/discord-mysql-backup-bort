const { SlashCommandBuilder, PermissionFlagsBits, ChannelType } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('unlock')
        .setDescription('Unlocks a text channel, allowing messages.')
        .addChannelOption(option =>
            option.setName('channel')
                .setDescription('The channel to unlock')
                .addChannelTypes(ChannelType.GuildText))
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels)
        .setDMPermission(false),
    async execute(interaction) {
        const channel = interaction.options.getChannel('channel') || interaction.channel;

        await channel.permissionOverwrites.edit(interaction.guild.roles.everyone, {
            SendMessages: null, // null inherits from category/server settings
        });

        await interaction.reply(`🔓 Channel ${channel} has been unlocked.`);
    },
};
