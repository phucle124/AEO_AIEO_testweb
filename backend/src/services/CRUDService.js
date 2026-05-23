const connection = require('../config/db')

const PostMessage = async(name,email,message)=>{
    const [results, fields] = await connection.query(`
        INSERT INTO user_req(name,email,message)
        VALUES(?,?,?)        
    `,[name,email,message]);
    
}

module.exports = {
    PostMessage
};