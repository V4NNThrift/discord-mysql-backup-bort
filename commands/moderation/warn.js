const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const config = require('config');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('warn')
        .setDescription('Warns a user and logs the warning.')
        .addUserOption(option => option.setName('target').setDescription('The user to warn').setRequired(true))
        .addStringOption(option => option.setName('reason').setDescription('The reason for the warning').setRequired(true))
        .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
        .setDMPermission(false),
    async execute(interaction) {
        const target = interaction.options.getUser('target');
        const reason = interaction.options.getString('reason');
        const modLogChannelId = config.get('discord.modLogChannelId');

        if (!modLogChannelId) {
            return interaction.reply({ content: 'Moderation log channel is not configured.', ephemeral: true });
        }

        const embed = new EmbedBuilder()
            .setColor('#ffcc00')
            .setTitle('User Warned')
            .addFields(
                { name: 'User', value: target.tag, inline: true },
                { name: 'Moderator', value: interaction.user.tag, inline: true },
                { name: 'Reason', value: reason }
            )
            .setTimestamp();

        // Send DM to user
        try {
            await target.send(`You have been warned in **${interaction.guild.name}** for the following reason: ${reason}`);
        } catch (error) {
            console.error(`Could not send DM to ${target.tag}.`);
        }

        // Send log to channel
        const logChannel = await interaction.guild.channels.fetch(modLogChannelId);
        if (logChannel) {
            await logChannel.send({ embeds: [embed] });
        }

        await interaction.reply({ content: `Successfully warned ${target.tag}.`, ephemeral: true });
    },
};
