const fs = require('fs');
if (fs.existsSync('config.env')) require('dotenv').config({ path: './config.env' });

function convertToBool(text, fault = 'true') {
    return text === fault ? true : false;
}

module.exports = {
    SESSION_ID: process.env.Silva~0V4VASJC#HU5848C3jCEpp9zmh5t_33y82LQmbNJLwt4bZbUWa-o || "",
    PREFIX: process.env.PREFIX || ".",
    BOT_NAME: process.env.BOT_NAME || "✦ Silva ✦ MD ✦",
    AUTO_STATUS_REACT: convertToBool(process.env.AUTO_STATUS_REACT, "true"),
    CUSTOM_REACT: convertToBool(process.env.CUSTOM_REACT, "true"),
    CUSTOM_REACT_EMOJIS: process.env.CUSTOM_REACT_EMOJIS || "💝,💖,💗,❤️‍🔥,❤️‍🩹,❤️,🩷,🧡,💛,💚,💙,🩵,💜,🤎,🖤,🩶,🤍",
    DELETE_LINKS: convertToBool(process.env.DELETE_LINKS, "true"),
    OWNER_NUMBER: process.env.OWNER_NUMBER || "+94784960224",
    OWNER_NAME: process.env.OWNER_NAME || "✦ DANU ✦ MD ✦",
    DESCRIPTION: process.env.DESCRIPTION || "*© ✦ DANU✦ MD ✦*",
    ALIVE_IMG: process.env.ALIVE_IMG || "https://i.ibb.co/BVt9McxS/photo-2025-06-15-12-14-29-7516148628621099032.jpg",
    LIVE_MSG: process.env.LIVE_MSG || "> DANU MD IS ACTIVE ⚡",
    READ_MESSAGE: convertToBool(process.env.READ_MESSAGE, "true"),
    AUTO_REACT: convertToBool(process.env.AUTO_REACT, "false"),
    ANTI_BAD: convertToBool(process.env.ANTI_BAD, "true"),
    AUTO_STATUS_SEEN: convertToBool(process.env.AUTO_STATUS_SEEN, "true"),
    AUTO_STATUS_REPLY: convertToBool(process.env.AUTO_STATUS_REPLY, "true"),
    AUTO_STATUS__MSG: process.env.AUTO_STATUS__MSG || "*👀 Seen by DANUWA MD ✅*",
    MODE: process.env.MODE || "public",
    ANTI_LINK: convertToBool(process.env.ANTI_LINK, "true"),
    AUTO_VOICE: convertToBool(process.env.AUTO_VOICE, "true"),
    AUTO_STICKER: convertToBool(process.env.AUTO_STICKER, "false"),
    AUTO_REPLY: convertToBool(process.env.AUTO_REPLY, "true"),
    HEART_REACT: convertToBool(process.env.HEART_REACT, "true"),
    OWNER_REACT: convertToBool(process.env.OWNER_REACT, "true"),
    ALWAYS_ONLINE: convertToBool(process.env.ALWAYS_ONLINE, "true"),
    PUBLIC_MODE: convertToBool(process.env.PUBLIC_MODE, "true"),
    AUTO_TYPING: convertToBool(process.env.AUTO_TYPING, "true"),
    ANTI_DEL_PATH: process.env.ANTI_DEL_PATH || "log",
    AUTO_RECORDING: convertToBool(process.env.AUTO_RECORDING, "true")
};

