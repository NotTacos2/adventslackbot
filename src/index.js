require("dotenv").config();

const { App } = require("@slack/bolt");

const app = new App({
    token: process.env.bottoken,
    appToken: process.env.apptoken,
    socketMode: true
});

(async () => {
    app.event("member_joined_channel", async ({ event, say }) => {
        if (event.channel === process.env.channelid) {
            await say(`Welcome to my channel <@${event.user}>!`)
        }
    });
    app.event("member_left_channel", async ({ event, say }) => {
        if (event.channel === process.env.channelid) {
            await say(`<@${event.user}> has left us, feeling sad today :(`)
        }
    });
    await app.start();
    console.log("bot is running!");
})();