const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('membercount')
        .setDescription('Shows the total number of members in the server.'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor('#0099ff')
            .setTitle('Member Count')
            .setDescription(`This server has **${interaction.guild.memberCount}** members.`)
            .setTimestamp();
        await interaction.reply({ embeds: [embed] });
    },
};
