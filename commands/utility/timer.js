const { SlashCommandBuilder } = require('discord.js');
const { setTimeout } = require('timers/promises');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('timer')
        .setDescription('Sets a timer.')
        .addIntegerOption(option => option.setName('minutes').setDescription('The number of minutes').setRequired(true))
        .addIntegerOption(option => option.setName('seconds').setDescription('The number of seconds'))
        .addStringOption(option => option.setName('message').setDescription('The reminder message')),
    async execute(interaction) {
        const minutes = interaction.options.getInteger('minutes');
        const seconds = interaction.options.getInteger('seconds') || 0;
        const message = interaction.options.getString('message') || 'Your timer is up!';

        const totalMilliseconds = (minutes * 60 + seconds) * 1000;

        if (totalMilliseconds <= 0) {
            return interaction.reply({ content: 'Please provide a valid duration.', ephemeral: true });
        }
        if (totalMilliseconds > 2147483647) { // Max setTimeout delay
             return interaction.reply({ content: 'The timer duration is too long (max ~24 days).', ephemeral: true });
        }

        await interaction.reply({ content: `Timer set for ${minutes} minutes and ${seconds} seconds. I will remind you!`, ephemeral: true });

        await setTimeout(totalMilliseconds);

        await interaction.followUp({ content: `<@${interaction.user.id}>, ${message}` });
    },
};
