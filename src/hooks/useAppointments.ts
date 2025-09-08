"use client"
import { useState, useEffect } from "react"
import toast from "react-hot-toast"
import { Appointment } from "@/interfaces/appointment"
import {
  fetchAppointments,
  createAppointment,
  updateAppointmentById,
  deleteAppointmentById,
} from "@/services/appointmentsService"

export function useAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(false)

  // 🔹 Cargar todas las citas
  const loadAppointments = async () => {
    setLoading(true)
    try {
      const data = await fetchAppointments()
      setAppointments(data)
    } catch (err) {
      toast.error("Error al cargar citas")
    } finally {
      setLoading(false)
    }
  }

  // 🔹 Crear una cita
  const addAppointment = async (data: Partial<Appointment>) => {
    try {
      const newAppointment = await createAppointment(data)
      setAppointments((prev) => [...prev, newAppointment])
      toast.success("Cita creada con éxito ✅")
    } catch (err) {
      toast.error("Error al crear la cita")
    }
  }

  // 🔹 Editar una cita
  const editAppointment = async (id: string, data: Partial<Appointment>) => {
    try {
      const updated = await updateAppointmentById(id, data)
      setAppointments((prev) =>
        prev.map((a) => (a.id === id ? updated : a))
      )
      toast.success("Cita actualizada con éxito ✅")
    } catch (err) {
      toast.error("Error al actualizar la cita")
    }
  }

  // 🔹 Eliminar una cita
  const removeAppointment = async (id: string) => {
    try {
      await deleteAppointmentById(id)
      setAppointments((prev) => prev.filter((a) => a.id !== id))
      toast.success("Cita eliminada con éxito 🗑️")
    } catch (err) {
      toast.error("Error al eliminar la cita")
    }
  }

  // Cargar citas al inicio
  useEffect(() => {
    loadAppointments()
  }, [])

  return {
    appointments,
    loading,
    loadAppointments,
    addAppointment,
    editAppointment,
    removeAppointment,
  }
}
