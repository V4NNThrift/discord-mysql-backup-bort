const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ban')
        .setDescription('Bans a user from the server.')
        .addUserOption(option => option.setName('target').setDescription('The user to ban').setRequired(true))
        .addStringOption(option => option.setName('reason').setDescription('The reason for banning'))
        .addIntegerOption(option => option.setName('delete_messages').setDescription('How many days of messages to delete (0-7)').setMinValue(0).setMaxValue(7))
        .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
        .setDMPermission(false),
    async execute(interaction) {
        const target = interaction.options.getUser('target');
        const reason = interaction.options.getString('reason') || 'No reason provided';
        const deleteMessageDays = interaction.options.getInteger('delete_messages') || 0;
        const member = await interaction.guild.members.fetch(target.id).catch(() => null);

        if (member && !member.bannable) {
            return interaction.reply({ content: 'I cannot ban this user. They may have a higher role than me.', ephemeral: true });
        }

        await interaction.guild.bans.create(target, {
            days: deleteMessageDays,
            reason: reason,
        });

        const embed = new EmbedBuilder()
            .setColor('#ff0000')
            .setTitle('User Banned')
            .addFields(
                { name: 'User', value: target.username },
                { name: 'Banned By', value: interaction.user.username },
                { name: 'Reason', value: reason }
            )
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
};
