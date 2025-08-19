const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('clear')
        .setDescription('Deletes a specified number of messages from this channel.')
        .addIntegerOption(option =>
            option.setName('amount')
                .setDescription('The number of messages to delete (1-100)')
                .setRequired(true)
                .setMinValue(1)
                .setMaxValue(100))
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
        .setDMPermission(false),
    async execute(interaction) {
        const amount = interaction.options.getInteger('amount');

        await interaction.channel.bulkDelete(amount, true) // true filters out messages older than 14 days
            .then(messages => {
                interaction.reply({ content: `Successfully deleted ${messages.size} messages.`, ephemeral: true });
            })
            .catch(error => {
                console.error(error);
                interaction.reply({ content: 'An error occurred while deleting messages.', ephemeral: true });
            });
    },
};
