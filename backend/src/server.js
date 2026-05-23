require('dotenv').config();
const path = require('path');
const express = require('express')
const cors = require('cors');
const app = express();
const apiRoute = require('./routes/api')
const webRoute = require('./routes/web')
app.use(express.urlencoded({extended:true}));
app.use(express.json());

//Static folder setup
app.use(express.static(path.join(__dirname, 'public')));

app.set('trust proxy', 1); //Giúp express tin tưởng vào proxy này

//MiddleWares
app.use(cors({
    origin: true,    // public url
            
    
    credentials: true                // Cho phép gửi Session/Cookie
}));

const port = process.env.PORT;


//Các Routers
app.use('/', webRoute);
// app.use('/', apiRoute);



app.listen(port, () =>{
    console.log(`Server is now running on port ${port}`);
});
