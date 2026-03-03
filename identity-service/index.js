const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json()); // Agar bisa membaca req.body JSON

const PORT = 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'rahasia_gereja_123';

// Simulasi Database Tabel m_pengguna & m_keluarga
const users = [
    { id: 'u1', email: 'pendeta@gpdi.com', password: '123', role: 'Pendeta', name: 'Pdt. Andreas' },
    { id: 'u2', email: 'jemaat@gpdi.com', password: '123', role: 'Jemaat', name: 'Keluarga Budi' },
    { id: 'u3', email: 'rayon1@gpdi.com', password: '123', role: 'Ketua Rayon', name: 'Bpk. Anton' }
];

// Endpoint: Login
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
        return res.status(401).json({ error: 'Email atau Password salah!' });
    }

    // Buat Token JWT (Berlaku 2 jam)
    const token = jwt.sign(
        { id: user.id, role: user.role, name: user.name }, 
        JWT_SECRET, 
        { expiresIn: '2h' }
    );

    res.json({ message: 'Login berhasil', token, role: user.role, name: user.name });
});

// Endpoint: Dapatkan Profil User (Bisa dipanggil oleh service lain nanti)
app.get('/:id', (req, res) => {
    const user = users.find(u => u.id === req.params.id);
    if (!user) return res.status(404).json({ error: 'User tidak ditemukan' });
    
    // Jangan kirim password!
    const { password, ...safeUser } = user;
    res.json(safeUser);
});

app.listen(PORT, () => {
    console.log(`[Identity Service] berjalan di port ${PORT}`);
});