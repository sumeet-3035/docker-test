const express = require('express');
const app = express();
const port = 3000;

app.get('/',(req,res)=>{
    res.send('Node is running on Fedora !');
});

app.listen(port,()=>{
    console.log(`Example app listinnig at http://localhost :${port}`);
});