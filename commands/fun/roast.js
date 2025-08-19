const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('roast')
        .setDescription('Roasts a user.')
        .addUserOption(option => option.setName('user').setDescription('The user to roast').setRequired(true)),
    async execute(interaction) {
        const user = interaction.options.getUser('user');
        const roasts = [
            `I'd agree with you but then we'd both be wrong.`,
            `I'm not insulting you, I'm describing you.`,
            `You're the reason the gene pool needs a lifeguard.`,
            `I've been called worse by better.`,
            `Someday you'll go far. I hope you stay there.`,
            `You're not pretty enough to be that dumb.`,
            `Were you born on a highway? Because that's where most accidents happen.`,
            `If I had a face like yours, I'd sue my parents.`
        ];
        const randomRoast = roasts[Math.floor(Math.random() * roasts.length)];
        await interaction.reply(`${user.username}, ${randomRoast}`);
    },
};
