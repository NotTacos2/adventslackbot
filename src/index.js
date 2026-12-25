require("dotenv").config();

const { App } = require("@slack/bolt");

const app = new App({
    token: process.env.bottoken,
    appToken: process.env.apptoken,
    socketMode: true
});

app.command("/sendagifttocollin", async ({ command, body, ack, respond, client }) => {
    await ack();
    const args = command.text.split(' ').slice();
    if (!args[0]) {
        await respond({ text: "Please leave a message for your gift to Collin!" });
        return;
    }
    await client.chat.postMessage({
        channel: process.env.userid,
        text: `Hey Collin, <@${body.user_id}> has left you a gift with a message! Their message was: ${args[0]}.`
    });
    await respond({ text: "Sent! Hopefully Collin can read it asap! "});
});

app.command("/collinsmemoriestable", async ({ command, ack, say }) => {
    await say({
        blocks: [
            {
                type: "section",
                text: {
                    type: "mrkdwn",
                    text: "Which desk would you like to see?"
                }
            },
            {
                type: "actions",
                elements: [
                    {
                        type: "button",
                        text: {
                            type: "plain_text",
                            text: "Desk 1",
                            emoji: false
                        },
                        action_id: "desk1"
                    },
                    {
                        type: "button",
                        text: {
                            type: "plain_text",
                            text: "Desk 2",
                            emoji: false
                        },
                        action_id: "desk2"
                    }
                ]
            }
        ]
    });
});

app.action("desk1", async ({ ack, say }) => {
    await ack();
    await say({
        blocks: [
            {
                type: "section",
                text: {
                    type: "mrkdwn",
                    text: "Which drawer would you like to see?"
                }
            },
            {
                type: "actions",
                elements: [
                    {
                        type: "button",
                        text: {
                            type: "plain_text",
                            text: "Left Drawer",
                            emoji: false
                        },
                        action_id: "desk1leftdrawer"
                    },
                    {
                        type: "button",
                        text: {
                            type: "plain_text",
                            text: "Top Drawer",
                            emoji: false
                        },
                        action_id: "desk1topdrawer"
                    },
                    {
                        type: "button",
                        text: {
                            type: "plain_text",
                            text: "Down Drawer",
                            emoji: false
                        },
                        action_id: "desk1downdrawer"
                    },
                    {
                        type: "button",
                        text: {
                            type: "plain_text",
                            text: "Right Drawer",
                            emoji: false
                        },
                        action_id: "desk1rightdrawer"
                    }
                ]
            }
        ]
    });
});

app.action("desk1leftdrawer", async ({ ack, say }) => {
    await ack();
    await say("I drew this painting for you! https://nottacos2.github.io/deskwebsite/painting.jpg");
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