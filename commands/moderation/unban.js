const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('unban')
        .setDescription('Unbans a user from the server.')
        .addStringOption(option => option.setName('user_id').setDescription('The ID of the user to unban').setRequired(true))
        .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
        .setDMPermission(false),
    async execute(interaction) {
        const userId = interaction.options.getString('user_id');

        try {
            const bannedUser = await interaction.guild.bans.fetch(userId);
            if (!bannedUser) {
                return interaction.reply({ content: 'That user is not banned.', ephemeral: true });
            }

            await interaction.guild.bans.remove(userId);

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('User Unbanned')
                .addFields(
                    { name: 'User ID', value: userId },
                    { name: 'Unbanned By', value: interaction.user.username }
                )
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });

        } catch (error) {
            console.error(error);
            if (error.code === 10026) { // Unknown Ban
                return interaction.reply({ content: 'That user is not banned or the ID is invalid.', ephemeral: true });
            }
            return interaction.reply({ content: 'An error occurred while trying to unban the user.', ephemeral: true });
        }
    },
};
