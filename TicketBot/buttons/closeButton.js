const {
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle
} = require("discord.js");


function closeButton() {

    return new ActionRowBuilder()
        .addComponents(

            new ButtonBuilder()
                .setCustomId("close_ticket")
                .setLabel("🔒 Закрыть тикет")
                .setStyle(ButtonStyle.Danger)

        );

}


module.exports = {
    closeButton
};