
const http = require('http');
const express = require('express');
const path = require('path');const app = express();

app.use(express.json());
app.use(express.static(__dirname + '/../Blog-Stiri/'));

app.get('/', function(req,res){
    res.sendFile(path.join(__dirname + '/../Blog-Stiri/index.html'));
});

const port = 8818;

const server = app.listen(port, () => {
    console.debug('Server listening on port ' + port);
});


