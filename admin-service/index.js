const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3003;
const JWT_SECRET = process.env.JWT_SECRET || 'rahasia_gereja_123';
// Perhatikan URL ini. Nanti di Docker, 'localhost' akan diganti jadi nama service-nya
const IDENTITY_URL = process.env.IDENTITY_URL || 'http://localhost:3001';

let letterRequests = [];

// Middleware Verifikasi Token
const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) return res.status(403).json({ error: 'Token tidak ada.' });
    const token = authHeader.split(' ')[1];
    
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) return res.status(401).json({ error: 'Token tidak valid.' });
        req.user = decoded; 
        next();
    });
};

// Endpoint: Jemaat Request Surat
app.post('/request', verifyToken, async (req, res) => {
    try {
        const jenisSurat = req.body.jenis_surat || 'Surat Keterangan';
        
        // KOMUNIKASI ANTAR SERVICE (Inter-Service Communication)
        // Admin Service memanggil Identity Service untuk mengambil profil lengkap user
        const response = await axios.get(`${IDENTITY_URL}/${req.user.id}`);
        const userData = response.data;

        // Simulasi Generate Nomor Surat
        const noSurat = `SRT/${new Date().getFullYear()}/${letterRequests.length + 1}`;
        
        const newRequest = {
            id: letterRequests.length + 1,
            no_surat: noSurat,
            jenis: jenisSurat,
            pemohon_id: req.user.id,
            nama_pemohon: userData.name, // Data ini didapat dari Identity Service!
            status: 'Diproses'
        };

        letterRequests.push(newRequest);

        // Simulasi kirim notifikasi ke Notification Service (berjalan di background)
        axios.post(`${process.env.NOTIFICATION_URL || 'http://localhost:3004'}/log`, {
            pesan: `User ${userData.name} membuat request ${jenisSurat}`
        }).catch(err => console.log('Gagal mengirim log ke notifikasi'));

        res.status(201).json({ 
            message: 'Request Surat Berhasil', 
            data: newRequest 
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({ error: 'Gagal memproses request surat' });
    }
});

app.listen(PORT, () => {
    console.log(`[Admin Service] berjalan di port ${PORT}`);
});