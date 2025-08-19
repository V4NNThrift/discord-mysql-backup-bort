const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const mexp = require('math-expression-evaluator');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('calculate')
        .setDescription('Evaluates a mathematical expression.')
        .addStringOption(option => option.setName('expression').setDescription('The expression to evaluate').setRequired(true)),
    async execute(interaction) {
        const expression = interaction.options.getString('expression');
        try {
            const result = mexp.eval(expression);
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('Calculator')
                .addFields(
                    { name: 'Expression', value: `\`\`\`${expression}\`\`\`` },
                    { name: 'Result', value: `\`\`\`${result}\`\`\`` }
                );
            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            await interaction.reply({ content: 'Invalid mathematical expression.', ephemeral: true });
        }
    },
};
