import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { toast } from 'react-toastify';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await api.post('/auth/login', { email, password });
            const { user, token } = response.data;
            login(token, user);
            toast.success(`Tekrar hoş geldiniz, ${user.forename}!`);

            if (user.role === 'patient') navigate('/patient');
            else if (user.role === 'doctor') navigate('/doctor');
            else if (user.role === 'admin') navigate('/admin');
        } catch (error: any) {
            toast.error(error.response?.data?.error || 'Giriş başarısız');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>Giriş Yap</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Şifre</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    <button type="submit" className="primary">Giriş Yap</button>
                </form>
                <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-medium)' }}>
                    Hesabınız yok mu? <Link to="/signup" style={{ color: 'var(--primary-color)', fontWeight: '600', textDecoration: 'none' }}>Kayıt Ol</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
