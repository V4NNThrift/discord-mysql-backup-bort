const { SlashCommandBuilder, PermissionsBitField } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('say')
        .setDescription('Repeats a message.')
        .addStringOption(option => option.setName('message').setDescription('The message to repeat').setRequired(true))
        .setDefaultMemberPermissions(PermissionsBitField.Flags.ManageMessages), // Restrict to mods
    async execute(interaction) {
        const message = interaction.options.getString('message');
        await interaction.reply({ content: 'Message sent!', ephemeral: true });
        await interaction.channel.send({
            content: message,
            allowedMentions: { parse: [] } // Don't allow any mentions
        });
    },
};
