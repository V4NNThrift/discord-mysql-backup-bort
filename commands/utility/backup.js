const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const mysqldump = require('mysqldump');
const config = require('config');
const { setTimeout } = require('timers/promises');

const dbname = config.get('mysql.database');
const host = config.get('mysql.host');
const username = config.get('mysql.username');
const password = config.get('mysql.password');
const servername = config.get('discord.servername');
const servericon = config.get('discord.servericon');
const backup_channel_id = config.get('discord.channelid');


async function createBackup(database, user, client) {
    const date_ob = new Date();
    let date = ("0" + date_ob.getDate()).slice(-2);
    let month = ("0" + (date_ob.getMonth() + 1)).slice(-2);
    let year = date_ob.getFullYear();
    let hours = date_ob.getHours();
    let minutes = date_ob.getMinutes();
    let seconds = date_ob.getSeconds();
    let currentDate = (date + "_" + month + "_" + year + "_" + hours + "_" + minutes + "_" + seconds);
    let file = process.cwd() + '/backups/' + database + '-' + currentDate + '.sql';
    let filename = database + '-' + currentDate + '.sql';

    mysqldump({
        connection: {
            host: host,
            user: username,
            password: password,
            database: database
        },
        dumpToFile: file,
        compressFile: false,
    });

    await setTimeout(1500);
    sendToDiscord(database, file, filename, user, client);
};

async function sendToDiscord(database, file, filename, user, client) {
    const embed = new EmbedBuilder()
        .setColor('#58BAFF')
        .setTitle(`${servername} | Datenbank Backup`)
        .setTimestamp()
        .setFooter({ text: servername, iconURL: servericon });

    if (user) {
        embed.addFields(
            { name: 'Dateiname', value: "`" + filename + "`" },
            { name: 'Datenbank', value: database },
            { name: 'Erstellt von', value: '<@' + user + '>' },
         )
    } else {
        embed.addFields(
            { name: 'Dateiname', value: "`" + filename + "`" },
            { name: 'Datenbank', value: database },
            { name: 'Erstellt von', value: 'System' },
        )
    };

    const backupchannel = await client.channels.fetch(backup_channel_id);
    await backupchannel.send({ embeds: [embed] });
    await setTimeout(250);
    await backupchannel.send({ files: [file] });
};


module.exports = {
	data: new SlashCommandBuilder()
		.setName('backup')
		.setDescription('Creates a backup of the database.'),
	async execute(interaction) {
        if (interaction.channel.id !== backup_channel_id) {
            await interaction.reply({ content: 'This command can only be used in the backup channel.', ephemeral: true });
            return;
        }
        const issuer = interaction.user.id;
		createBackup(dbname, issuer, interaction.client);
        await interaction.reply({ content: 'Backup created!', ephemeral: true });
	},
    createBackup,
    sendToDiscord
};
