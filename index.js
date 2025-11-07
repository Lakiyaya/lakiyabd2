const express = require('express');
const app = express();
const bodyParser = require("body-parser");
const path = require("path");

require('events').EventEmitter.defaultMaxListeners = 500;

const PORT = process.env.PORT || 8000;
const __path = process.cwd();
let code = require('./pair'); 

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/code', code);

// pair.html එක නැතිනම් මේ route එක temporarily skip වෙනවා
app.use('/pair', async (req, res, next) => {
    const filePath = path.join(__path, 'pair.html');
    res.sendFile(filePath, (err) => {
        if (err) {
            console.log('⚠️ pair.html not found, skipping route.');
            res.status(404).send('pair.html file not found');
        }
    });
});

// MAIN.html route (case-sensitive fix)
app.use('/', async (req, res, next) => {
    const filePath = path.join(__path, 'MAIN.html');
    res.sendFile(filePath, (err) => {
        if (err) {
            console.error('❌ MAIN.html file not found:', err.message);
            res.status(404).send('MAIN.html file not found');
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`
Don't Forget To Give Star ‼️

GROUP BROADCAST POWER BY LOD TECH SITE LIVE 😀

Server running on http://localhost:${PORT}
Your service is live on Render 🌐
`);
});

module.exports = app;
