export interface Appointment {
    id: string;
    date: Date;
    description: string;
    status: AppointmentStatus;
}

export enum AppointmentStatus {
    PENDING = 'PENDING',
    CONFIRMED = 'CONFIRMED',
    CANCELLED = 'CANCELLED',
}
  