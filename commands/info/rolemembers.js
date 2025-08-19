const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('rolemembers')
        .setDescription('Lists all members with a specific role.')
        .addRoleOption(option => option.setName('role').setDescription('The role to list members for').setRequired(true)),
    async execute(interaction) {
        const role = interaction.options.getRole('role');

        // Fetching members might be necessary if the cache is not complete
        await interaction.guild.members.fetch();

        const memberList = role.members.map(m => m.user.username).join('\n');

        if (!memberList) {
            await interaction.reply(`No members have the ${role.name} role.`);
            return;
        }

        const embed = new EmbedBuilder()
            .setColor(role.hexColor)
            .setTitle(`Members with the ${role.name} role (${role.members.size})`)
            .setTimestamp();

        // Truncate if the list is too long for an embed description
        if (memberList.length > 4096) {
            embed.setDescription(memberList.substring(0, 4090) + '...');
        } else {
            embed.setDescription(memberList);
        }

        await interaction.reply({ embeds: [embed] });
    },
};
