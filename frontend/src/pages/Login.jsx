import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../api/client';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            // Memanggil Identity Service melalui API Gateway
            const response = await apiClient.post('/auth/login', { email, password });
            
            // Simpan token dan nama ke memori browser (Local Storage)
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('userName', response.data.name);
            localStorage.setItem('userRole', response.data.role);
            
            alert('Login Berhasil!');
            navigate('/dashboard'); // Pindah ke halaman dashboard
        } catch (error) {
            alert('Login gagal! Cek email dan password Anda.');
            console.error(error);
        }
    };

    return (
        <div style={{ padding: '50px', maxWidth: '400px', margin: 'auto', textAlign: 'center' }}>
            <h2>Login Sistem Gereja</h2>
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <input 
                    type="email" 
                    placeholder="Email (contoh: jemaat@gpdi.com)" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    required 
                    style={{ padding: '10px' }}
                />
                <input 
                    type="password" 
                    placeholder="Password (ketik: 123)" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required 
                    style={{ padding: '10px' }}
                />
                <button type="submit" style={{ padding: '10px', backgroundColor: '#007BFF', color: 'white', border: 'none' }}>
                    Masuk
                </button>
            </form>
        </div>
    );
}