const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const ms = require('ms');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('mute')
        .setDescription('Mutes a user for a specified duration.')
        .addUserOption(option => option.setName('target').setDescription('The user to mute').setRequired(true))
        .addStringOption(option => option.setName('duration').setDescription('Duration of the mute (e.g., 10m, 1h, 1d)').setRequired(true))
        .addStringOption(option => option.setName('reason').setDescription('The reason for muting'))
        .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
        .setDMPermission(false),
    async execute(interaction) {
        const target = interaction.options.getUser('target');
        const durationStr = interaction.options.getString('duration');
        const reason = interaction.options.getString('reason') || 'No reason provided';
        const member = await interaction.guild.members.fetch(target.id);

        if (!member) {
            return interaction.reply({ content: 'That user is not in this server.', ephemeral: true });
        }
        if (!member.moderatable) {
            return interaction.reply({ content: 'I cannot mute this user. They may have a higher role than me or I lack permissions.', ephemeral: true });
        }

        const durationMs = ms(durationStr);
        if (isNaN(durationMs)) {
            return interaction.reply({ content: 'Invalid duration format. Use format like "10m", "1h", "1d".', ephemeral: true });
        }
        if (durationMs > 2419200000) { // 28 days in ms, Discord's max
            return interaction.reply({ content: 'Duration cannot be longer than 28 days.', ephemeral: true });
        }

        await member.timeout(durationMs, reason);

        const embed = new EmbedBuilder()
            .setColor('#ff0000')
            .setTitle('User Muted')
            .addFields(
                { name: 'User', value: target.username },
                { name: 'Duration', value: durationStr },
                { name: 'Reason', value: reason }
            )
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
};
