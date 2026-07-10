const {
    ChannelType,
    PermissionFlagsBits
} = require("discord.js");

const fs = require("fs");
const path = require("path");

const { closeButton } = require("../buttons/closeButton");


module.exports = async (interaction, client) => {

    if (!interaction.isButton()) return;


    try {


        // ======================
        // ЗАЯВКА В КЛАН
        // ======================

        if (interaction.customId === "create_application") {


            const guild = interaction.guild;

            let number = 1;


            while (
                guild.channels.cache.find(
                    c => c.name.includes(`заявка-${number}`)
                )
            ) {
                number++;
            }



            const category = guild.channels.cache.find(

                c =>
                c.name === "🏰 Заявки в клан" &&
                c.type === ChannelType.GuildCategory

            );



            const channel = await guild.channels.create({

                name:`🏰・заявка-${number}`,

                type:ChannelType.GuildText,

                parent:category?.id,


                permissionOverwrites:[

                    {
                        id:guild.id,

                        deny:[
                            PermissionFlagsBits.ViewChannel
                        ]
                    },


                    {
                        id:interaction.user.id,

                        allow:[

                            PermissionFlagsBits.ViewChannel,

                            PermissionFlagsBits.SendMessages

                        ]

                    }

                ]

            });



            await channel.send({

                content:
`🏰 **Заявка в клан Rustme**

Игрок: ${interaction.user}

1. Ник в Rust:
2. Возраст:
3. Часы в Rust:
4. Есть микрофон?
5. Почему хотите вступить?`,

                components:[
                    closeButton()
                ]

            });



            await interaction.reply({

                content:`✅ Заявка создана: ${channel}`,

                ephemeral:true

            });

        }





        // ======================
        // ЖАЛОБА
        // ======================


        if (interaction.customId === "create_report") {


            const guild = interaction.guild;


            let number = 1;



            while (

                guild.channels.cache.find(

                    c => c.name.includes(`жалоба-${number}`)

                )

            ) {

                number++;

            }




            const category = guild.channels.cache.find(

                c =>

                c.name === "⚠️ Жалобы" &&

                c.type === ChannelType.GuildCategory

            );





            const channel = await guild.channels.create({

                name:`⚠️・жалоба-${number}`,

                type:ChannelType.GuildText,

                parent:category?.id

            });





            await channel.send({

                content:
`⚠️ **Жалоба Rustme**

Игрок: ${interaction.user}

1. Ник нарушителя:
2. Что произошло?
3. Доказательства:`,

                components:[
                    closeButton()
                ]

            });





            await interaction.reply({

                content:`✅ Жалоба создана: ${channel}`,

                ephemeral:true

            });


        }







        // ======================
        // ЗАКРЫТИЕ ТИКЕТА
        // ======================


        if (interaction.customId === "close_ticket") {



            await interaction.deferReply({

                ephemeral:true

            });




            const channel = interaction.channel;




            const messages = await channel.messages.fetch({

                limit:100

            });




            let logText = "";




            messages.reverse().forEach(msg => {


                if(msg.content){


                    logText +=

                    `\n${msg.author.tag}: ${msg.content}`;


                }


            });







            // ЛОГИ


            const logs = interaction.guild.channels.cache.get(

                "1525217596100579449"

            );





            if(logs && logs.isTextBased()){


                await logs.send({

                    content:

`🔒 **Закрытый тикет**

📌 Канал:
${channel.name}

👤 Закрыл:
${interaction.user}

📅 Дата:
${new Date().toLocaleString()}

📜 История сообщений:
${logText.substring(0,1800)}`

                });


            }







            // БАЗА ТИКЕТОВ



            const file = path.join(

                __dirname,

                "../database/tickets.json"

            );





            let tickets = [];




            if(fs.existsSync(file)){



                const data = fs.readFileSync(

                    file,

                    "utf8"

                );




                if(data){

                    tickets = JSON.parse(data);

                }


            }





            tickets.push({

                channel:channel.name,

                closedBy:interaction.user.tag,

                date:new Date().toLocaleString()

            });





            fs.writeFileSync(

                file,

                JSON.stringify(

                    tickets,

                    null,

                    2

                )

            );








            // ПЕРЕНОС В ЗАКРЫТЫЕ



            let category;





            if(channel.name.includes("заявка")){



                category = interaction.guild.channels.cache.find(

                    c =>

                    c.name === "📁 Закрытые заявки"

                );



            } else {



                category = interaction.guild.channels.cache.find(

                    c =>

                    c.name === "📁 Закрытые жалобы"

                );


            }







            if(category){


                await channel.setParent(

                    category.id

                );


            }






            await channel.setName(

                `🔒・${channel.name}`

            );






            await interaction.editReply(

                "✅ Тикет закрыт и лог отправлен"

            );



        }





    } catch(error) {


        console.error(error);



        if(!interaction.replied){


            await interaction.reply({

                content:"❌ Ошибка бота",

                ephemeral:true

            });


        }


    }


};