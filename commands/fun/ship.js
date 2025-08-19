const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ship')
        .setDescription('Ships two users together.')
        .addUserOption(option => option.setName('user1').setDescription('The first user').setRequired(true))
        .addUserOption(option => option.setName('user2').setDescription('The second user')),
    async execute(interaction) {
        const user1 = interaction.options.getUser('user1');
        const user2 = interaction.options.getUser('user2') || interaction.user;

        if (user1.id === user2.id) {
            return interaction.reply({ content: 'You can\'t ship someone with themselves!', ephemeral: true });
        }

        const percentage = Math.floor(Math.random() * 101);

        const embed = new EmbedBuilder()
            .setColor('#ff69b4')
            .setTitle('Love Calculator')
            .setDescription(`❤️ **${user1.username}** + **${user2.username}** = **${percentage}%** Love ❤️`);

        await interaction.reply({ embeds: [embed] });
    },
};
