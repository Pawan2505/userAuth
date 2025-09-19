
const express = require('express');
const db = require('./backend/config/db');
const port = 3000;
const app = express();

app.use(express.urlencoded());
app.use('/',require('./backend/routes/index.routes'));

app.listen(port,(err)=>{
    if(err){
        console.log(err);
    }else{
        console.log(`server is run on port`, port);
    }
})
