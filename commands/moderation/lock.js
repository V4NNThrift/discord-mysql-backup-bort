const { SlashCommandBuilder, PermissionFlagsBits, ChannelType } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('lock')
        .setDescription('Locks a text channel, preventing messages.')
        .addChannelOption(option =>
            option.setName('channel')
                .setDescription('The channel to lock')
                .addChannelTypes(ChannelType.GuildText)) // Only allow text channels
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels)
        .setDMPermission(false),
    async execute(interaction) {
        const channel = interaction.options.getChannel('channel') || interaction.channel;

        await channel.permissionOverwrites.edit(interaction.guild.roles.everyone, {
            SendMessages: false,
        });

        await interaction.reply(`🔒 Channel ${channel} has been locked.`);
    },
};
