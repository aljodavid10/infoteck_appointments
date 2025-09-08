"use client"
import { useState } from "react"
import { useAppointments } from "@/hooks/useAppointments"
import toast from "react-hot-toast"

export default function AppointmentTable() {
  const { appointments, loading, removeAppointment } = useAppointments()
  const [search, setSearch] = useState("")

  if (loading) return (
    <div className="bg-slate-50 min-h-screen flex flex-col items-center justify-center p-4 font-sans">
      <div className="flex items-center space-x-2 text-gray-600">
        <svg className="animate-spin h-8 w-8 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="text-xl">Cargando citas...</p>
      </div>
    </div>
  );

  const filtered = appointments.filter((a) => {
    const desc = a.description?.toLowerCase() || ""
    const usr = a.user?.toLowerCase() || ""
    return desc.includes(search.toLowerCase()) || usr.includes(search.toLowerCase())
  })

  return (
    <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Listado de Citas</h2>
      <div className="relative mb-6">
        <input
          placeholder="Buscar por descripción, usuario o estado..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 shadow-sm text-gray-700"
        />
        <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
        </svg>
      </div>
      <div className="overflow-x-auto rounded-xl">
        <table className="min-w-full bg-white border-separate border-spacing-0">
          <thead className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
            <tr className="border-b border-gray-200">
              <th className="py-3 px-6 text-left">Fecha</th>
              <th className="py-3 px-6 text-left">Descripción</th>
              <th className="py-3 px-6 text-left hidden sm:table-cell">Usuario</th>
              <th className="py-3 px-6 text-center hidden sm:table-cell">Estado</th>
              <th className="py-3 px-6 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm font-light">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center p-4 text-gray-500">
                  No se encontraron citas.
                </td>
              </tr>
            ) : (
              filtered.map((a) => (
                <tr key={a.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors duration-200 ease-in-out">
                  <td className="py-4 px-6 whitespace-nowrap">
                    {new Date(a.date).toLocaleString()}
                  </td>
                  <td className="py-4 px-6">{a.description}</td>
                  <td className="py-4 px-6 hidden sm:table-cell">{a.user}</td>
                  <td className="py-4 px-6 text-center hidden sm:table-cell">
                    <span className={`py-1 px-3 rounded-full text-xs font-semibold
                      ${a.status === 'CONFIRMED' ? 'bg-green-200 text-green-800' :
                        a.status === 'PENDING' ? 'bg-yellow-200 text-yellow-800' :
                        a.status === 'CANCELLED' ? 'bg-red-600 text-white' :
                        'bg-blue-200 text-blue-800'
                      }`}
                    >
                      {a.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center flex gap-3 justify-center">
                    {/* Editar */}
                    <a
                      href={`/citas/${a.id}`}
                      className="text-blue-500 hover:text-blue-700 transition-colors duration-200"
                      aria-label={`Editar cita ${a.id}`}
                    >
                      <svg className="w-5 h-5 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L15.232 5.232z"></path>
                      </svg>
                    </a>
                    {/* Eliminar */}
                    <button
                      onClick={() => removeAppointment(a.id)}
                      className="text-red-600 hover:text-red-800 transition-colors duration-200"
                      aria-label={`Eliminar cita ${a.id}`}
                    >
                      <svg className="w-5 h-5 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3H4m16 0H4"></path>
                      </svg>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
