import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import type { Doctor, Appointment } from '../types/index';
import { toast } from 'react-toastify';

const PatientDashboard = () => {
    const { user, logout } = useAuth();
    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [selectedDoctor, setSelectedDoctor] = useState<string>('');
    const [appointmentDate, setAppointmentDate] = useState('');

    useEffect(() => {
        fetchDoctors();
        fetchAppointments();
    }, []);

    const fetchDoctors = async () => {
        try {
            const response = await api.get('/doctors');
            setDoctors(response.data);
        } catch (error) {
            console.error('Error fetching doctors', error);
            toast.error('Doktorlar yüklenemedi');
        }
    };

    const fetchAppointments = async () => {
        try {
            const response = await api.get('/appointments');
            setAppointments(response.data);
        } catch (error) {
            console.error('Error fetching appointments', error);
            toast.error('Randevular yüklenemedi');
        }
    };

    const handleBookAppointment = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/appointments', {
                appointment: {
                    doctor_id: selectedDoctor,
                    appointment_date: appointmentDate,
                    status: 'pending'
                }
            });
            toast.success('Randevu başarıyla oluşturuldu!');
            setSelectedDoctor('');
            setAppointmentDate('');
            fetchAppointments();
        } catch (error: any) {
            const errorMessage = error.response?.data?.errors
                ? (Array.isArray(error.response.data.errors)
                    ? error.response.data.errors.join(', ')
                    : error.response.data.errors)
                : error.response?.data?.error || 'Randevu oluşturulamadı';
            toast.error(errorMessage);
        }
    };

    const handleCancelAppointment = async (id: number) => {
        if (!window.confirm('Bu randevuyu iptal etmek istediğinize emin misiniz?')) return;

        try {
            await api.delete(`/appointments/${id}`);
            toast.success('Randevu iptal edildi');
            fetchAppointments();
        } catch (error) {
            toast.error('Randevu iptal edilemedi');
        }
    };

    return (
        <div className="container">
            <header>
                <div>
                    <h1>Hasta Paneli</h1>
                    <p>Hoş geldiniz, {user?.forename} {user?.surname}</p>
                </div>
                <button className="danger" onClick={logout}>Çıkış Yap</button>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
                <section>
                    <h2>Randevu Al</h2>
                    <form onSubmit={handleBookAppointment}>
                        <div className="form-group">
                            <label>Doktor Seçin</label>
                            <select value={selectedDoctor} onChange={(e) => setSelectedDoctor(e.target.value)} required>
                                <option value="">-- Doktor Seçin --</option>
                                {doctors.map((doc) => (
                                    <option key={doc.id} value={doc.id}>
                                        Dr. {doc.user.forename} {doc.user.surname} ({doc.specialization})
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Tarih & Saat</label>
                            <input
                                type="datetime-local"
                                value={appointmentDate}
                                onChange={(e) => setAppointmentDate(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit" className="primary">Randevu Oluştur</button>
                    </form>
                </section>

                <section>
                    <h2>Randevularım</h2>
                    <div className="grid-list" style={{ gridTemplateColumns: '1fr' }}>
                        {appointments.length === 0 ? (
                            <p style={{ color: 'var(--text-light)', textAlign: 'center', padding: '2rem' }}>Henüz randevunuz bulunmamaktadır.</p>
                        ) : (
                            appointments.map((apt) => (
                                <div key={apt.id} className="card-item" style={{ borderLeft: `4px solid var(--${apt.status === 'confirmed' ? 'secondary' : apt.status === 'cancelled' ? 'danger' : 'warning'}-color)` }}>
                                    <div className="card-header">
                                        <div>
                                            <div className="card-title">Dr. {apt.doctor?.user.forename} {apt.doctor?.user.surname}</div>
                                            <div className="card-subtitle">
                                                {new Date(apt.appointment_date).toLocaleString('tr-TR', { dateStyle: 'long', timeStyle: 'short' })}
                                            </div>
                                        </div>
                                        <span className={`status-badge status-${apt.status}`}>
                                            {apt.status === 'pending' ? 'Beklemede' : apt.status === 'confirmed' ? 'Onaylandı' : 'İptal'}
                                        </span>
                                    </div>
                                    {apt.status !== 'cancelled' && (
                                        <button className="danger" onClick={() => handleCancelAppointment(apt.id)} style={{ alignSelf: 'flex-end', padding: '0.5rem 1rem', fontSize: '0.8rem' }}>
                                            İptal Et
                                        </button>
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

export default PatientDashboard;
