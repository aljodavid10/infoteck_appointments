export enum AppointmentStatus {
    PENDING = "PENDING",
    CONFIRMED = "CONFIRMED",
    CANCELLED = "CANCELLED",
  }
  
  export interface Appointment {
    id: string
    date: string
    description: string
    status: AppointmentStatus
    user: string
  }