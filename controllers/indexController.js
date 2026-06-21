const messages = require("../data/messages.js")

async function indexController(req,res){
    await res.render("index",{messages:messages}); // the app.set views in the app. js do the work to get main views folder
}


module.exports={indexController};