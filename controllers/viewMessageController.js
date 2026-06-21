// viewMessageController.js

const messages = require("../data/messages")

async function viewMessageController(req,res){
    const messageId = Number(req.params.messageId)
    const message = messages[messageId]
    if (!message){
        return res.status(404).send("Message not found")
    }
    const text = messages[messageId].text
    const user = messages[messageId].user
    const added = messages[messageId].added
    await res.render("viewMessageView",{text:text, user:user, added:added}); // 
}

module.exports={viewMessageController};

