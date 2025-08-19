const { SlashCommandBuilder, AttachmentBuilder } = require('discord.js');
const qrcode = require('qrcode');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('qr')
        .setDescription('Generates a QR code from text.')
        .addStringOption(option => option.setName('text').setDescription('The text to encode').setRequired(true)),
    async execute(interaction) {
        const text = interaction.options.getString('text');

        try {
            const qrDataURL = await qrcode.toDataURL(text);
            const base64Data = qrDataURL.replace(/^data:image\/png;base64,/, "");
            const buffer = Buffer.from(base64Data, 'base64');
            const attachment = new AttachmentBuilder(buffer, { name: 'qrcode.png' });

            await interaction.reply({ files: [attachment] });
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'Could not generate QR code.', ephemeral: true });
        }
    },
};
