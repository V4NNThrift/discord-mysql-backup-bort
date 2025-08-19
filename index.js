const fs = require('node:fs');
const path = require('node:path');
const { Client, GatewayIntentBits, Partials, Collection, Events } = require('discord.js');
const cron = require('node-cron');
const findRemoveSync = require('find-remove');
const config = require('config');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
    ],
    partials: [Partials.Channel],
});

client.commands = new Collection();
const foldersPath = path.join(__dirname, 'commands');
const commandFolders = fs.readdirSync(foldersPath);

for (const folder of commandFolders) {
	const commandsPath = path.join(foldersPath, folder);
	const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
	for (const file of commandFiles) {
		const filePath = path.join(commandsPath, file);
		const command = require(filePath);
		if ('data' in command && 'execute' in command) {
            command.category = folder; // Add category property
			client.commands.set(command.data.name, command);
		} else {
			console.log(`[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`);
		}
	}
}

const cronjob = config.get('general.cronjob');
const servername = config.get('discord.servername');
const dbname = config.get('mysql.database');
const activity = config.get('discord.bot_activity');
const token = config.get('discord.token');
const delete_backups = config.get('general.delete_backups');

client.once(Events.ClientReady, () => {
    client.user.setPresence({
        activities: [{ name: activity }],
        status: 'online',
    });
    console.log(`${servername} | DB-Backup started succesfully`);
});

if (delete_backups) {
    cron.schedule(cronjob, () => {
        findRemoveSync(__dirname + '/backups', {age: {seconds: 604800}, extensions: ['.sql']});
    });
};

cron.schedule(cronjob, () => {
   const backupCommand = require('./commands/utility/backup.js');
   backupCommand.createBackup(dbname, null, client);
});

client.on(Events.InteractionCreate, async interaction => {
	if (!interaction.isChatInputCommand()) return;

	const command = interaction.client.commands.get(interaction.commandName);

	if (!command) {
		console.error(`No command matching ${interaction.commandName} was found.`);
		return;
	}

	try {
		await command.execute(interaction);
	} catch (error) {
		console.error(error);
		if (interaction.replied || interaction.deferred) {
			await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
		} else {
			await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
		}
	}
});

client.login(token);
