import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import type { Appointment, Availability } from '../types/index';
import { toast } from 'react-toastify';

const DoctorDashboard = () => {
    const { user, logout } = useAuth();
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [availabilities, setAvailabilities] = useState<Availability[]>([]);

    useEffect(() => {
        fetchAppointments();
        fetchAvailabilities();
    }, []);

    const fetchAppointments = async () => {
        try {
            const response = await api.get('/appointments');
            setAppointments(response.data);
        } catch (error) {
            console.error('Error fetching appointments', error);
            toast.error('Randevular yüklenemedi');
        }
    };

    const fetchAvailabilities = async () => {
        try {
            // Fetch all availabilities - backend will filter by logged-in doctor
            const response = await api.get('/availabilities');
            setAvailabilities(response.data);
        } catch (error) {
            console.error('Error fetching availabilities', error);
            toast.error('Müsaitlik durumu yüklenemedi');
        }
    };

    const handleUpdateStatus = async (id: number, status: string) => {
        try {
            await api.put(`/appointments/${id}`, {
                appointment: { status }
            });
            toast.success(`Randevu ${status === 'confirmed' ? 'onaylandı' : 'iptal edildi'}`);
            fetchAppointments();
        } catch (error: any) {
            const errorMessage = error.response?.data?.errors
                ? (Array.isArray(error.response.data.errors)
                    ? error.response.data.errors.join(', ')
                    : error.response.data.errors)
                : error.response?.data?.error || 'İşlem başarısız';
            toast.error(errorMessage);
        }
    };

    return (
        <div className="container">
            <header>
                <div>
                    <h1>Doktor Paneli</h1>
                    <p>Hoş geldiniz, Dr. {user?.forename} {user?.surname}</p>
                </div>
                <button className="danger" onClick={logout}>Çıkış Yap</button>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
                <section>
                    <h2>Müsaitlik Ekle</h2>
                    <form onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.currentTarget);
                        const date = formData.get('date') as string;
                        const start = formData.get('start') as string;
                        const end = formData.get('end') as string;

                        api.post('/availabilities', {
                            availability: {
                                available_date: date,
                                start_time: start,
                                end_time: end
                            }
                        }).then(() => {
                            toast.success('Müsaitlik eklendi');
                            fetchAvailabilities();
                            (e.target as HTMLFormElement).reset();
                        }).catch(() => toast.error('Ekleme başarısız'));
                    }}>
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            <div className="form-group">
                                <label>Tarih</label>
                                <input type="date" name="date" required />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div className="form-group">
                                    <label>Başlangıç</label>
                                    <input type="time" name="start" required />
                                </div>
                                <div className="form-group">
                                    <label>Bitiş</label>
                                    <input type="time" name="end" required />
                                </div>
                            </div>
                            <button type="submit" className="primary" style={{ marginTop: '0.5rem' }}>Ekle</button>
                        </div>
                    </form>

                    <h3 style={{ marginTop: '2rem', marginBottom: '1rem', color: 'var(--text-medium)' }}>Çalışma Saatleri</h3>
                    <div className="grid-list" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '1rem' }}>
                        {availabilities.map((av) => (
                            <div key={av.id} className="card-item" style={{ textAlign: 'center', padding: '1rem' }}>
                                <div className="card-title" style={{ fontSize: '0.9rem' }}>{new Date(av.available_date).toLocaleDateString('tr-TR')}</div>
                                <div className="card-subtitle" style={{ justifyContent: 'center' }}>{av.start_time.substring(0, 5)} - {av.end_time.substring(0, 5)}</div>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h2>Randevularım</h2>
                    <div className="grid-list" style={{ gridTemplateColumns: '1fr' }}>
                        {appointments.length === 0 ? (
                            <p style={{ color: 'var(--text-light)', textAlign: 'center', padding: '2rem' }}>Henüz randevu talebi yok.</p>
                        ) : (
                            appointments.map((apt) => (
                                <div key={apt.id} className="card-item" style={{ borderLeft: `4px solid var(--${apt.status === 'confirmed' ? 'secondary' : apt.status === 'cancelled' ? 'danger' : 'warning'}-color)` }}>
                                    <div className="card-header">
                                        <div>
                                            <div className="card-title">Hasta: {apt.patient?.forename} {apt.patient?.surname}</div>
                                            <div className="card-subtitle">
                                                {new Date(apt.appointment_date).toLocaleString('tr-TR', { dateStyle: 'long', timeStyle: 'short' })}
                                            </div>
                                        </div>
                                        <span className={`status-badge status-${apt.status}`}>
                                            {apt.status === 'pending' ? 'Beklemede' : apt.status === 'confirmed' ? 'Onaylandı' : 'İptal'}
                                        </span>
                                    </div>
                                    {apt.status === 'pending' && (
                                        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
                                            <button className="primary" onClick={() => handleUpdateStatus(apt.id, 'confirmed')} style={{ flex: 1, background: 'var(--secondary-color)' }}>Onayla</button>
                                            <button className="danger" onClick={() => handleUpdateStatus(apt.id, 'cancelled')} style={{ flex: 1 }}>Reddet</button>
                                        </div>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default DoctorDashboard;
