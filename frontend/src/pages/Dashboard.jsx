import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../api/client';

export default function Dashboard() {
    const navigate = useNavigate();
    const userName = localStorage.getItem('userName');
    const userRole = localStorage.getItem('userRole');
    const [pesanSurat, setPesanSurat] = useState('');

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    const handleRequestSurat = async () => {
        try {
            setPesanSurat('Sedang memproses...');
            // Memanggil Admin Service melalui API Gateway
            // Token JWT akan dikirim otomatis oleh axios interceptor yang kita buat di client.js
            const response = await apiClient.post('/admin/request', {
                jenis_surat: 'Surat Keterangan Keanggotaan'
            });
            
            setPesanSurat(`Sukses! ${response.data.data.no_surat} telah dibuat untuk ${response.data.data.nama_pemohon}`);
        } catch (error) {
            setPesanSurat('Gagal membuat request surat.');
            console.error(error);
        }
    };

    return (
        <div style={{ padding: '50px', maxWidth: '600px', margin: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2>Dashboard {userRole}</h2>
                <button onClick={handleLogout} style={{ padding: '5px 15px', backgroundColor: 'red', color: 'white' }}>Logout</button>
            </div>
            
            <div style={{ border: '1px solid #ccc', padding: '20px', marginTop: '20px', borderRadius: '8px' }}>
                <h3>Selamat Datang, {userName}!</h3>
                <p>Apa yang ingin Anda lakukan hari ini?</p>
                
                <button 
                    onClick={handleRequestSurat} 
                    style={{ padding: '15px', backgroundColor: '#28a745', color: 'white', border: 'none', cursor: 'pointer', fontSize: '16px' }}
                >
                    ✉️ Request Surat Keterangan
                </button>

                {pesanSurat && (
                    <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#e9ecef', borderRadius: '5px' }}>
                        <strong>Status Sistem:</strong> <br/> {pesanSurat}
                    </div>
                )}
            </div>
        </div>
    );
}