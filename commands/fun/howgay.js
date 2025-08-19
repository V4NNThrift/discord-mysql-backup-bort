const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('howgay')
        .setDescription('Calculates how gay a user is.')
        .addUserOption(option => option.setName('user').setDescription('The user to rate')),
    async execute(interaction) {
        const user = interaction.options.getUser('user') || interaction.user;
        const percentage = Math.floor(Math.random() * 101);

        const embed = new EmbedBuilder()
            .setColor('#ff00ff')
            .setTitle('Gay-o-meter')
            .setDescription(`${user.username} is ${percentage}% gay! 🏳️‍🌈`);

        await interaction.reply({ embeds: [embed] });
    },
};
