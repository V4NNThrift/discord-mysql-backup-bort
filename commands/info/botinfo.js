const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('botinfo')
        .setDescription('Provides information about the bot.'),
    async execute(interaction) {
        const client = interaction.client;

        // Uptime calculation
        let totalSeconds = (client.uptime / 1000);
        let days = Math.floor(totalSeconds / 86400);
        totalSeconds %= 86400;
        let hours = Math.floor(totalSeconds / 3600);
        totalSeconds %= 3600;
        let minutes = Math.floor(totalSeconds / 60);
        let seconds = Math.floor(totalSeconds % 60);
        let uptimeString = `${days}d, ${hours}h, ${minutes}m, ${seconds}s`;

        const embed = new EmbedBuilder()
            .setColor('#0099ff')
            .setTitle('Bot Information')
            .setThumbnail(client.user.displayAvatarURL())
            .addFields(
                { name: 'Bot Name', value: client.user.username, inline: true },
                { name: 'Bot ID', value: client.user.id, inline: true },
                { name: 'Servers', value: client.guilds.cache.size.toString(), inline: true },
                { name: 'Users', value: client.guilds.cache.reduce((a, g) => a + g.memberCount, 0).toString(), inline: true },
                { name: 'Discord.js Version', value: require('discord.js').version, inline: true },
                { name: 'Node.js Version', value: process.version, inline: true },
                { name: 'Uptime', value: uptimeString, inline: false }
            )
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
};
