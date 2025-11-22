import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
    const { user, logout } = useAuth();
    const [stats, setStats] = useState({
        total_appointments: 0,
        total_doctors: 0,
        total_patients: 0
    });

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const response = await api.get('/reports/summary');
            setStats(response.data);
        } catch (error: any) {
            console.error('Error fetching stats', error);
            const errorMessage = error.response?.data?.error || 'Raporlar yüklenemedi';
            toast.error(errorMessage);
        }
    };

    return (
        <div className="container">
            <header>
                <div>
                    <h1>Yönetici Paneli</h1>
                    <p>Hoş geldiniz, {user?.forename} {user?.surname}</p>
                </div>
                <button className="danger" onClick={logout}>Çıkış Yap</button>
            </header>

            <section>
                <h2>Sistem Özeti</h2>
                <div className="stats-grid">
                    <div className="stat-card" style={{ borderTop: '4px solid var(--primary-color)' }}>
                        <div className="stat-label">Toplam Randevu</div>
                        <div className="stat-value">{stats.total_appointments}</div>
                    </div>
                    <div className="stat-card" style={{ borderTop: '4px solid var(--secondary-color)' }}>
                        <div className="stat-label">Toplam Doktor</div>
                        <div className="stat-value" style={{ color: 'var(--secondary-color)' }}>{stats.total_doctors}</div>
                    </div>
                    <div className="stat-card" style={{ borderTop: '4px solid var(--accent-color)' }}>
                        <div className="stat-label">Toplam Hasta</div>
                        <div className="stat-value" style={{ color: 'var(--accent-color)' }}>{stats.total_patients}</div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AdminDashboard;
