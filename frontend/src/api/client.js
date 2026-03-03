import axios from 'axios';

// Semua request dari Frontend akan menembak ke API Gateway (Port 3000)
const apiClient = axios.create({
    baseURL: 'http://localhost:3000/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

// Interceptor: Otomatis menyisipkan Token JWT ke setiap request jika tokennya ada
apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default apiClient;