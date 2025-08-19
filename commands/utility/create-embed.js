const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('create-embed')
        .setDescription('Creates a custom embed message.')
        .addStringOption(option => option.setName('title').setDescription('The title of the embed').setRequired(true))
        .addStringOption(option => option.setName('description').setDescription('The description of the embed').setRequired(true))
        .addStringOption(option => option.setName('color').setDescription('The hex color for the embed (e.g., #ff0000)')),
    async execute(interaction) {
        const title = interaction.options.getString('title');
        const description = interaction.options.getString('description');
        const color = interaction.options.getString('color') || '#0099ff';

        // Basic hex color validation
        if (!/^#[0-9A-F]{6}$/i.test(color)) {
            return interaction.reply({ content: 'That is not a valid hex color. Please use the format `#RRGGBB`.', ephemeral: true });
        }

        const embed = new EmbedBuilder()
            .setTitle(title)
            .setDescription(description)
            .setColor(color);

        await interaction.reply({ embeds: [embed] });
    },
};
