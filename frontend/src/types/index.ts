export interface User {
    id: number;
    forename: string;
    surname: string;
    email: string;
    role: 'patient' | 'doctor' | 'admin';
    phone_number?: string;
}

export interface Doctor {
    id: number;
    user_id: number;
    specialization: string;
    user: User;
}

export interface Appointment {
    id: number;
    doctor_id: number;
    patient_id: number;
    appointment_date: string;
    status: 'pending' | 'confirmed' | 'cancelled';
    doctor?: Doctor;
    patient?: User;
}

export interface Availability {
    id: number;
    doctor_id: number;
    available_date: string;
    start_time: string;
    end_time: string;
}

export interface AuthResponse {
    user: User;
    token: string;
}
