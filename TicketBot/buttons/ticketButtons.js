const {
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle
} = require("discord.js");


function applicationButton() {
    return new ActionRowBuilder()
        .addComponents(
            new ButtonBuilder()
                .setCustomId("create_application")
                .setLabel("Создать заявку")
                .setStyle(ButtonStyle.Success)
        );
}


function reportButton() {
    return new ActionRowBuilder()
        .addComponents(
            new ButtonBuilder()
                .setCustomId("create_report")
                .setLabel("Создать жалобу")
                .setStyle(ButtonStyle.Danger)
        );
}


module.exports = {
    applicationButton,
    reportButton
};