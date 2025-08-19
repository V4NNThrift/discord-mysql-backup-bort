const { SlashCommandBuilder } = require('discord.js');
const figlet = require('figlet');
const util = require('util');
const figletAsync = util.promisify(figlet.text);

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ascii')
        .setDescription('Converts text to ASCII art.')
        .addStringOption(option => option.setName('text').setDescription('The text to convert').setRequired(true)),
    async execute(interaction) {
        const text = interaction.options.getString('text');

        try {
            const data = await figletAsync(text, { font: 'Standard' });
            if (data.length > 1990) { // a little buffer for the code ticks
                 return interaction.reply({ content: 'The output is too long to display in Discord.', ephemeral: true });
            }
            await interaction.reply('```' + data + '```');
        } catch (err) {
            console.error('Figlet error:', err);
            await interaction.reply({ content: 'Something went wrong while converting the text.', ephemeral: true });
        }
    },
};
