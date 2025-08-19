const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fetch = require('node-fetch');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('urban')
        .setDescription('Searches Urban Dictionary for a term.')
        .addStringOption(option => option.setName('term').setDescription('The term to search for').setRequired(true)),
    async execute(interaction) {
        const term = interaction.options.getString('term');
        const url = `http://api.urbandictionary.com/v0/define?term=${encodeURIComponent(term)}`;

        try {
            await interaction.deferReply();

            const response = await fetch(url);
            const data = await response.json();

            if (!data.list || data.list.length === 0) {
                return interaction.editReply({ content: `No definition found for "${term}".`, ephemeral: true });
            }

            const [definition] = data.list;

            const embed = new EmbedBuilder()
                .setColor('#1D2439')
                .setTitle(definition.word)
                .setURL(definition.permalink)
                .addFields(
                    { name: 'Definition', value: definition.definition.replace(/[\[\]]/g, '') }, // remove brackets
                    { name: 'Example', value: definition.example.replace(/[\[\]]/g, '') },
                    { name: 'Rating', value: `👍 ${definition.thumbs_up} | 👎 ${definition.thumbs_down}` }
                );

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: 'An error occurred while searching Urban Dictionary.', ephemeral: true });
        }
    },
};
