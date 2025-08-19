const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('unmute')
        .setDescription('Unmutes a user.')
        .addUserOption(option => option.setName('target').setDescription('The user to unmute').setRequired(true))
        .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
        .setDMPermission(false),
    async execute(interaction) {
        const target = interaction.options.getUser('target');
        const member = await interaction.guild.members.fetch(target.id);

        if (!member) {
            return interaction.reply({ content: 'That user is not in this server.', ephemeral: true });
        }
        if (!member.moderatable) {
            return interaction.reply({ content: 'I cannot unmute this user.', ephemeral: true });
        }
        if (!member.isCommunicationDisabled()) {
            return interaction.reply({ content: 'This user is not muted.', ephemeral: true });
        }

        await member.timeout(null); // Passing null removes the timeout

        const embed = new EmbedBuilder()
            .setColor('#00ff00')
            .setTitle('User Unmuted')
            .addFields({ name: 'User', value: target.username })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
};
