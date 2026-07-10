require("dotenv").config();

const {
    Client,
    GatewayIntentBits,
    ChannelType
} = require("discord.js");

const {
    applicationButton,
    reportButton
} = require("./buttons/ticketButtons");

const interactionCreate = require("./events/interactionCreate");


const client = new Client({
    intents: [
        GatewayIntentBits.Guilds
    ]
});


// кнопки и тикеты
client.on("interactionCreate", (interaction) => {
    interactionCreate(interaction, client);
});


client.once("clientReady", async () => {

    console.log(`✅ Бот запущен: ${client.user.tag}`);


    for (const guild of client.guilds.cache.values()) {


        let info = guild.channels.cache.find(
            c => c.name === "📢 ИНФОРМАЦИЯ" &&
            c.type === ChannelType.GuildCategory
        );


        if (!info) {
            info = await guild.channels.create({
                name: "📢 ИНФОРМАЦИЯ",
                type: ChannelType.GuildCategory
            });
        }



        // канал заявки

        let application = guild.channels.cache.find(
            c => c.name === "🏰・заявка-в-клан"
        );


        if (!application) {

            application = await guild.channels.create({
                name: "🏰・заявка-в-клан",
                type: ChannelType.GuildText,
                parent: info.id
            });

        }


        const appMessages = await application.messages.fetch({limit:10});

        const appMessage = appMessages.find(
            m => m.author.id === client.user.id
        );


        if (!appMessage) {

            await application.send({
                content:
                "🏰 **Заявка в клан Rustme**\n\nНажмите кнопку ниже, чтобы создать заявку.",
                components:[
                    applicationButton()
                ]
            });

        }



        // канал жалобы


        let report = guild.channels.cache.find(
            c => c.name === "⚠️・жалоба"
        );


        if (!report) {

            report = await guild.channels.create({
                name:"⚠️・жалоба",
                type:ChannelType.GuildText,
                parent:info.id
            });

        }


        const reportMessages = await report.messages.fetch({limit:10});

        const reportMessage = reportMessages.find(
            m => m.author.id === client.user.id
        );


        if (!reportMessage) {

            await report.send({
                content:
                "⚠️ **Жалоба Rustme**\n\nНажмите кнопку ниже, чтобы создать жалобу.",
                components:[
                    reportButton()
                ]
            });

        }

    }

});


client.login(process.env.TOKEN);