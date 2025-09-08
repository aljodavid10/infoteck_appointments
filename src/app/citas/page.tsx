// src/app/citas/page.tsx
import AppointmentTable from "@/components/AppointmentTable"
import AppointmentForm from "@/components/AppointmentForm"

export default function CitasPage() {
  return (
    <div className="bg-slate-50 min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-7xl">
        <a
          href={'/'}
          className="flex items-center text-blue-500 hover:text-blue-700 transition-colors duration-200 mb-4"
        >
          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
          </svg>
          Volver al inicio
        </a> 
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Gestión de Citas Médicas</h1>
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="w-full lg:w-1/3">
            <AppointmentForm />
          </div>
          <div className="w-full lg:w-2/3">
            <AppointmentTable />
          </div>
        </div>
      </div>
    </div>
  )
}
