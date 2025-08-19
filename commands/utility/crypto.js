const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fetch = require('node-fetch');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('crypto')
        .setDescription('Gets the current price of a cryptocurrency.')
        .addStringOption(option => option.setName('coin').setDescription('The cryptocurrency ID (e.g., bitcoin, ethereum)').setRequired(true))
        .addStringOption(option => option.setName('currency').setDescription('The currency to display the price in (e.g., usd, eur)').setDefault('usd')),
    async execute(interaction) {
        const coin = interaction.options.getString('coin').toLowerCase();
        const currency = interaction.options.getString('currency').toLowerCase();

        const url = `https://api.coingecko.com/api/v3/simple/price?ids=${coin}&vs_currencies=${currency}`;

        try {
            await interaction.deferReply();

            const response = await fetch(url);
            const data = await response.json();

            if (!data[coin] || !data[coin][currency]) {
                return interaction.editReply({ content: `Could not find the price for "${coin}" in "${currency}". Please check the coin ID.`, ephemeral: true });
            }

            const price = data[coin][currency];

            const embed = new EmbedBuilder()
                .setColor('#f7931a') // Bitcoin orange
                .setTitle(`Price of ${coin.charAt(0).toUpperCase() + coin.slice(1)}`)
                .setDescription(`${price.toLocaleString()} ${currency.toUpperCase()}`)
                .setTimestamp()
                .setFooter({ text: 'Powered by CoinGecko' });

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: 'An error occurred while fetching cryptocurrency data.', ephemeral: true });
        }
    },
};
