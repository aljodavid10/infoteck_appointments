// src/services/appointments.ts
import { Appointment } from "../interfaces/appointment"

async function handleResponse(response: Response) {
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || `Error ${response.status}: ${response.statusText}`);
  }
  return response.json();
}

export async function fetchAppointments(): Promise<Appointment[]> {
  const res = await fetch("/api/appointments");
  return handleResponse(res);
}

export async function createAppointment(data: Partial<Appointment>) {
  const res = await fetch("/api/appointments", {
    method: "POST",
    body: JSON.stringify(data),
    headers: { "Content-Type": "application/json" },
  });
  return handleResponse(res);
}

export async function updateAppointmentById(id: string, data: Partial<Appointment>) {
  const res = await fetch(`/api/appointments/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
    headers: { "Content-Type": "application/json" },
  });
  return handleResponse(res);
}

export async function deleteAppointmentById(id: string) {
  const res = await fetch(`/api/appointments/${id}`, {
    method: "DELETE",
  });
  return handleResponse(res);
}