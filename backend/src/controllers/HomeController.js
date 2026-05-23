const { PostMessage } = require("../services/CRUDService");
const path = require('path');
const HomePage = (req,res)=>{
    res.sendFile(path.join(__dirname, '../views', 'index.html'));
}

const sendMessage = async (req,res) =>{
    const name = req.body.Name;
    const email = req.body.Email;
    const message = req.body.Message;
    console.log(name);
    console.log(email);
    console.log(message);
    await PostMessage(name,email,message);

    res.redirect("/");
}

module.exports = {
    sendMessage, HomePage
};