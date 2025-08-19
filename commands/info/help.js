const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Lists all available commands or info about a specific command.')
        .addStringOption(option =>
            option.setName('command')
                .setDescription('The command to get help for')
                .setRequired(false)),
    async execute(interaction) {
        const commands = interaction.client.commands;
        const commandName = interaction.options.getString('command');

        if (commandName) {
            const command = commands.get(commandName);
            if (!command) {
                return interaction.reply({ content: 'That\'s not a valid command!', ephemeral: true });
            }

            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle(`Help: /${command.data.name}`)
                .setDescription(command.data.description);

            if(command.data.options && command.data.options.length > 0){
                const options = command.data.options.map(opt => `\`${opt.name}\`: ${opt.description}`).join('\n');
                embed.addFields({ name: 'Options', value: options });
            }

            return interaction.reply({ embeds: [embed] });

        } else {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('Help - All Commands')
                .setDescription('Here is a list of all my commands. Use `/help [command]` for more info on a specific command.');

            const categories = [...new Set(commands.map(c => c.category))];

            for (const category of categories.sort()) { // Sort categories alphabetically
                const categoryCommands = commands.filter(c => c.category === category)
                                                 .map(c => `\`/${c.data.name}\``)
                                                 .join(' ');
                if (categoryCommands.length > 0) {
                    embed.addFields({ name: category.charAt(0).toUpperCase() + category.slice(1), value: categoryCommands });
                }
            }
            return interaction.reply({ embeds: [embed] });
        }
    },
};
