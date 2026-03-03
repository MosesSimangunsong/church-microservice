const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3002;
const JWT_SECRET = process.env.JWT_SECRET || 'rahasia_gereja_123';

// Simulasi Database Tabel t_jadwal_kegiatan
let schedules = [
    { id: 1, title: 'Ibadah Raya Minggu', time: '09:00 WIB', location: 'Gedung Utama' },
    { id: 2, title: 'Ibadah Pemuda', time: '18:00 WIB', location: 'Ruang Serbaguna' }
];

// Middleware: Verifikasi JWT
const verifyToken = (req, res, next) => {
    // Token biasanya dikirim di header: "Authorization: Bearer <token>"
    const authHeader = req.headers['authorization'];
    if (!authHeader) return res.status(403).json({ error: 'Akses ditolak. Token tidak ada.' });

    const token = authHeader.split(' ')[1];
    
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) return res.status(401).json({ error: 'Token tidak valid atau kadaluarsa.' });
        req.user = decoded; // Simpan data user (id, role, name) ke request
        next();
    });
};

// Endpoint: Lihat Jadwal (Publik, tidak perlu token)
app.get('/schedules', (req, res) => {
    res.json(schedules);
});

// Endpoint: Tambah Jadwal (Hanya untuk Pendeta & Ketua Rayon)
app.post('/schedules', verifyToken, (req, res) => {
    if (req.user.role !== 'Pendeta' && req.user.role !== 'Ketua Rayon') {
        return res.status(403).json({ error: 'Anda tidak memiliki izin membuat jadwal!' });
    }

    const newSchedule = {
        id: schedules.length + 1,
        title: req.body.title,
        time: req.body.time,
        location: req.body.location,
        createdBy: req.user.name // Diambil dari JWT
    };

    schedules.push(newSchedule);
    res.status(201).json({ message: 'Jadwal berhasil ditambahkan', schedule: newSchedule });
});

app.listen(PORT, () => {
    console.log(`[Event Service] berjalan di port ${PORT}`);
});