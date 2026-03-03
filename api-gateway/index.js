const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = 3000;

// Izinkan akses dari Frontend
app.use(cors());

// Routing ke Identity Service
app.use('/api/auth', createProxyMiddleware({ 
    target: process.env.IDENTITY_URL || 'http://localhost:3001', 
    changeOrigin: true 
}));

// Routing ke Event Service
app.use('/api/events', createProxyMiddleware({ 
    target: process.env.EVENT_URL || 'http://localhost:3002', 
    changeOrigin: true 
}));

// Routing ke Admin Service (Nanti di Part 2)
app.use('/api/admin', createProxyMiddleware({ 
    target: process.env.ADMIN_URL || 'http://localhost:3003', 
    changeOrigin: true 
}));

app.get('/', (req, res) => res.send('API Gateway Church System is Running!'));

app.listen(PORT, () => {
    console.log(`[API Gateway] berjalan di http://localhost:${PORT}`);
});