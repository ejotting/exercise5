const express = require('express');
const path = require('path');

const app = express();

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname,'script.html'));
});

app.get('/api/usersports',(req,res) => {
    const sports = [{
        name: 'Ethan',
        sport: 'Disc Golf',
    }, {
        name: 'Tyson',
        sport: 'Pickleball',
    }];

    res.json(sports)
});

app.listen(3000, () => {
    console.log('Server is listening');
});