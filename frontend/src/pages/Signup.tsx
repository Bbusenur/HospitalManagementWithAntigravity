import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { toast } from 'react-toastify';

const Signup = () => {
    const [formData, setFormData] = useState({
        forename: '',
        surname: '',
        email: '',
        password: '',
        role: 'patient',
        specialization: '',
        phone_number: ''
    });
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await api.post('/auth/signup', formData);
            const { user, token } = response.data;
            login(token, user);
            toast.success('Hesap başarıyla oluşturuldu!');

            if (user.role === 'patient') navigate('/patient');
            else if (user.role === 'doctor') navigate('/doctor');
            else if (user.role === 'admin') navigate('/admin');
        } catch (error: any) {
            toast.error(error.response?.data?.errors?.join(', ') || 'Kayıt başarısız');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>Kayıt Ol</h2>
                <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="form-group">
                            <label>Ad</label>
                            <input name="forename" value={formData.forename} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Soyad</label>
                            <input name="surname" value={formData.surname} onChange={handleChange} required />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input name="email" type="email" value={formData.email} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Şifre</label>
                        <input name="password" type="password" value={formData.password} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Rol</label>
                        <select name="role" value={formData.role} onChange={handleChange}>
                            <option value="patient">Hasta</option>
                            <option value="doctor">Doktor</option>
                        </select>
                    </div>
                    {formData.role === 'doctor' && (
                        <div className="form-group">
                            <label>Uzmanlık</label>
                            <input name="specialization" value={formData.specialization} onChange={handleChange} required />
                        </div>
                    )}
                    <button type="submit" className="primary">Kayıt Ol</button>
                </form>
                <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-medium)' }}>
                    Zaten hesabınız var mı? <Link to="/login" style={{ color: 'var(--primary-color)', fontWeight: '600', textDecoration: 'none' }}>Giriş Yap</Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
