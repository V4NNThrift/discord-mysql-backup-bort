const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fetch = require('node-fetch');
const config = require('config');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('weather')
        .setDescription('Gets the current weather for a city.')
        .addStringOption(option => option.setName('city').setDescription('The city to get weather for').setRequired(true)),
    async execute(interaction) {
        const city = interaction.options.getString('city');
        const apiKey = config.get('apiKeys.weather');

        if (!apiKey) {
            return interaction.reply({ content: 'The weather API key is not configured. Please contact the bot owner.', ephemeral: true });
        }

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        try {
            await interaction.deferReply(); // Defer reply as API call can take time

            const response = await fetch(url);
            const data = await response.json();

            if (data.cod === '404') {
                return interaction.editReply({ content: `City not found: ${city}`, ephemeral: true });
            }
            if (data.cod !== 200) {
                return interaction.editReply({ content: 'Could not retrieve weather data.', ephemeral: true });
            }

            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle(`Weather in ${data.name}`)
                .setThumbnail(`http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`)
                .addFields(
                    { name: 'Condition', value: data.weather[0].main, inline: true },
                    { name: 'Description', value: data.weather[0].description, inline: true },
                    { name: 'Temperature', value: `${data.main.temp}°C`, inline: true },
                    { name: 'Feels Like', value: `${data.main.feels_like}°C`, inline: true },
                    { name: 'Humidity', value: `${data.main.humidity}%`, inline: true },
                    { name: 'Wind Speed', value: `${data.wind.speed} m/s`, inline: true }
                )
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: 'An error occurred while fetching weather data.', ephemeral: true });
        }
    },
};
