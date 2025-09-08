"use client"

import { createContext, useContext, useState } from "react"
import { Appointment } from "@/interfaces/appointment"
import { createAppointment, updateAppointmentById, deleteAppointmentById } from "@/services/appointmentsService"

interface AppointmentsContextProps {
  appointments: Appointment[]
  addAppointment: (a: Omit<Appointment, "id" | "status">) => Promise<void>
  editAppointment: (id: string, data: Partial<Appointment>) => Promise<void>
  removeAppointment: (id: string) => Promise<void>
}

const AppointmentsContext = createContext<AppointmentsContextProps | undefined>(undefined)

export function AppointmentsProvider({ children }: { children: React.ReactNode }) {
  const [appointments, setAppointments] = useState<Appointment[]>([])

  const addAppointment = async (a: Omit<Appointment, "id" | "status">) => {
    const newAppointment = await createAppointment(a)
    setAppointments((prev) => [...prev, newAppointment])
  }

  const editAppointment = async (id: string, data: Partial<Appointment>) => {
    const updated = await updateAppointmentById(id, data)
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...updated } : a))
    )
  }

  const removeAppointment = async (id: string) => {
    await deleteAppointmentById(id)
    setAppointments((prev) => prev.filter((a) => a.id !== id))
  }

  return (
    <AppointmentsContext.Provider value={{ appointments, addAppointment, editAppointment, removeAppointment }}>
      {children}
    </AppointmentsContext.Provider>
  )
}

export function useAppointments() {
  const context = useContext(AppointmentsContext)
  if (!context) {
    throw new Error("useAppointments debe usarse dentro de AppointmentsProvider")
  }
  return context
}
