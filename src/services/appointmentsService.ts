import { Appointment, AppointmentStatus } from "@/types/Appointment";
import { v4 as uuidv4 } from "uuid";

const appointments: Appointment[] = [];

export const getAppointments = (): Appointment[] => appointments;

export const createAppointment = (
  date: Date,
  description: string
): Appointment => {
  if (!description.trim()) {
    throw new Error("La descripción no puede estar vacía");
  }

  if (date <= new Date()) {
    throw new Error("La fecha debe ser futura");
  }

  const newAppointment: Appointment = {
    id: uuidv4(),
    date,
    description,
    status: AppointmentStatus.PENDING,
  };

  appointments.push(newAppointment);
  return newAppointment;
};

export const updateAppointment = (
  id: string,
  data: Partial<Pick<Appointment, "date" | "description" | "status">>
): Appointment => {
  const index = appointments.findIndex((a) => a.id === id);
  if (index === -1) throw new Error("Cita no encontrada");

  appointments[index] = { ...appointments[index], ...data };
  return appointments[index];
};
