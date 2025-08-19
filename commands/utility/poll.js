const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('poll')
        .setDescription('Creates a poll.')
        .addStringOption(option => option.setName('question').setDescription('The poll question').setRequired(true))
        .addStringOption(option => option.setName('option1').setDescription('Poll option 1').setRequired(true))
        .addStringOption(option => option.setName('option2').setDescription('Poll option 2').setRequired(true))
        .addStringOption(option => option.setName('option3').setDescription('Poll option 3'))
        .addStringOption(option => option.setName('option4').setDescription('Poll option 4'))
        .addStringOption(option => option.setName('option5').setDescription('Poll option 5'))
        .addStringOption(option => option.setName('option6').setDescription('Poll option 6'))
        .addStringOption(option => option.setName('option7').setDescription('Poll option 7'))
        .addStringOption(option => option.setName('option8').setDescription('Poll option 8'))
        .addStringOption(option => option.setName('option9').setDescription('Poll option 9'))
        .addStringOption(option => option.setName('option10').setDescription('Poll option 10')),
    async execute(interaction) {
        const question = interaction.options.getString('question');
        const options = [];
        for (let i = 1; i <= 10; i++) {
            const option = interaction.options.getString(`option${i}`);
            if (option) {
                options.push(option);
            }
        }

        const numberEmojis = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];

        const embed = new EmbedBuilder()
            .setColor('#0099ff')
            .setTitle(question)
            .setDescription(options.map((opt, i) => `${numberEmojis[i]} ${opt}`).join('\n'))
            .setTimestamp()
            .setFooter({ text: `Poll started by ${interaction.user.username}` });

        const pollMessage = await interaction.reply({ embeds: [embed], fetchReply: true });

        for (let i = 0; i < options.length; i++) {
            await pollMessage.react(numberEmojis[i]);
        }
    },
};
