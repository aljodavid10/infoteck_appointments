"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Appointment, AppointmentStatus } from "@/interfaces/appointment"
import toast from "react-hot-toast"
import { useAppointments } from "@/context/AppointmentsContext"

export default function EditAppointmentPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const { appointments, editAppointment } = useAppointments()

  const [appointment, setAppointment] = useState<Appointment | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  // formatea una ISO string a "YYYY-MM-DDTHH:mm" local para el input datetime-local
  const formatDateLocal = (isoDate: string) => {
    if (!isoDate) return ""
    const d = new Date(isoDate)
    const pad = (n: number) => n.toString().padStart(2, "0")
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
      d.getHours()
    )}:${pad(d.getMinutes())}`
  }

  // parsea la fecha del input (local "YYYY-MM-DDTHH:mm") a ISO string (UTC)
  const parseLocalToISO = (localDatetime: string) => {
    if (!localDatetime) return new Date().toISOString()
    // new Date("YYYY-MM-DDTHH:mm") interpreta en la zona local del navegador
    return new Date(localDatetime).toISOString()
  }

  useEffect(() => {
    const found = appointments.find((a) => a.id === id)
    setAppointment(found ?? null)
    setLoading(false)
  }, [id, appointments])

  const validateAppointment = (appt: Appointment) => {
    if (!appt.description || !appt.description.trim())
      return "La descripción no puede estar vacía"
    if (!appt.date) return "La fecha es inválida"
    if (new Date(appt.date).getTime() <= Date.now()) return "La fecha debe ser futura"
    return null
  }

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!appointment) return

    const error = validateAppointment(appointment)
    if (error) {
      toast.error(error)
      return
    }

    setSaving(true)
    try {
      await editAppointment(id!, {
        description: appointment.description,
        date: appointment.date,
        status: appointment.status,
      })
      toast.success("Cita actualizada")
      router.push("/citas")
    } catch (err) {
      console.error(err)
      toast.error("Error al actualizar la cita")
    } finally {
      setSaving(false)
    }
  }

  const statusLabels: Record<AppointmentStatus, string> = {
    [AppointmentStatus.PENDING]: "Pendiente",
    [AppointmentStatus.CONFIRMED]: "Confirmada",
    [AppointmentStatus.CANCELLED]: "Cancelada",
  }

  if (loading) return <p className="p-4">Cargando...</p>

  if (!appointment)
    return (
      <div className="p-6">
        <p className="mb-4">No se encontró la cita.</p>
        <button
          onClick={() => router.push("/citas")}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Volver
        </button>
      </div>
    )

  return (
    <div className="bg-slate-50 min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-lg">
        <button
          onClick={() => router.push("/citas")}
          className="flex items-center text-gray-500 hover:text-gray-700 transition-colors duration-200 mb-4"
        >
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
          </svg>
          Volver
        </button>

        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">Editar Cita</h1>

        <form onSubmit={handleUpdate} className="flex flex-col gap-4">
          {/* Fecha */}
          <div className="relative">
            <input
              type="datetime-local"
              value={formatDateLocal(appointment.date)}
              onChange={(e) =>
                setAppointment((prev) =>
                  prev ? { ...prev, date: parseLocalToISO(e.target.value) } : prev
                )
              }
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 shadow-sm text-gray-700"
              aria-label="Fecha y hora"
            />
            <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
          </div>

          {/* Descripción */}
          <div className="relative">
            <input
              type="text"
              placeholder="Descripción"
              value={appointment.description}
              onChange={(e) =>
                setAppointment((prev) => (prev ? { ...prev, description: e.target.value } : prev))
              }
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 shadow-sm text-gray-700"
            />
            <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M15 12h.01"></path>
            </svg>
          </div>

          {/* Estado */}
          <div className="relative">
            <select
              value={appointment.status}
              onChange={(e) =>
                setAppointment((prev) =>
                  prev ? { ...prev, status: e.target.value as AppointmentStatus } : prev
                )
              }
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 shadow-sm text-gray-700 appearance-none"
              aria-label="Estado"
            >
              {Object.values(AppointmentStatus).map((status) => (
                <option key={status} value={status}>
                  {statusLabels[status]}
                </option>
              ))}
            </select>
            <svg className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4"></path>
            </svg>
          </div>

          {/* Botón */}
          <button
            type="submit"
            className={`w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 shadow-md flex items-center justify-center gap-2 ${saving ? "opacity-70 cursor-not-allowed" : ""}`}
            disabled={saving}
            aria-disabled={saving}
          >
            {saving ? (
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7H5a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-3m-4-7l2-2m0 0l2.585-2.585a2 2 0 012.828 0l2.586 2.586a2 2 0 010 2.828L14 15m-4-7l-4 4"></path>
                </svg>
                Guardar cambios
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  )
}
