const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('roll')
        .setDescription('Rolls a dice.')
        .addIntegerOption(option => option.setName('sides').setDescription('The number of sides on the dice').setRequired(false)),
    async execute(interaction) {
        const sides = interaction.options.getInteger('sides') || 6;
        if (sides <= 0) {
            return interaction.reply({ content: 'The number of sides must be positive.', ephemeral: true });
        }
        const result = Math.floor(Math.random() * sides) + 1;
        await interaction.reply(`🎲 You rolled a **${result}** on a ${sides}-sided dice!`);
    },
};
