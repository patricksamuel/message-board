//newPostController.js
const messages = require("../data/messages")

async function newPostController(req,res){
    await messages.push({
        text: req.body.messageText,
        user: req.body.messageUser,
        added: new Date()
    })
    await res.redirect("/")
}

module.exports={newPostController};
