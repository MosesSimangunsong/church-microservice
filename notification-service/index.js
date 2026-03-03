const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3004;
let logs = [];

app.post('/log', (req, res) => {
    const { pesan } = req.body;
    const logEntry = `[${new Date().toISOString()}] LOG: ${pesan}`;
    logs.push(logEntry);
    
    console.log(logEntry); // Tampilkan di terminal Docker nanti
    
    res.status(200).json({ success: true });
});

app.get('/logs', (req, res) => {
    res.json(logs);
});

app.listen(PORT, () => {
    console.log(`[Notification Service] berjalan di port ${PORT}`);
});