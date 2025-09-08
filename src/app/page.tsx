import Link from "next/link"
import { getAppointments } from "@/lib/db"
import { AppointmentStatus } from "@/interfaces/appointment"

export default function HomePage() {
  const appointments = getAppointments()

  const pending = appointments.filter((a) => a.status === AppointmentStatus.PENDING).length
  const confirmed = appointments.filter((a) => a.status === AppointmentStatus.CONFIRMED).length
  const cancelled = appointments.filter((a) => a.status === AppointmentStatus.CANCELLED).length

  return (
    
    <main className="bg-slate-50 min-h-screen flex items-center justify-center p-4 sm:p-6 font-sans">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-4xl text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          Sistema de Reservas de Citas Médicas
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-yellow-50 text-yellow-800 rounded-xl p-6 shadow-md border border-yellow-200">
            <h2 className="text-lg font-semibold mb-2">Pendientes</h2>
            <p className="text-4xl font-bold">{pending}</p>
          </div>
          <div className="bg-green-50 text-green-800 rounded-xl p-6 shadow-md border border-green-200">
            <h2 className="text-lg font-semibold mb-2">Confirmadas</h2>
            <p className="text-4xl font-bold">{confirmed}</p>
          </div>
          <div className="bg-red-50 text-red-800 rounded-xl p-6 shadow-md border border-red-200">
            <h2 className="text-lg font-semibold mb-2">Canceladas</h2>
            <p className="text-4xl font-bold">{cancelled}</p>
          </div>
        </div>

        <Link
          href="/citas"
          className="inline-flex items-center justify-center bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md transform hover:scale-105"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
          </svg>
          Ir al listado de citas
        </Link>
      </div>
    </main>
  )
}
