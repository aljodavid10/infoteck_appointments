import fs from "fs"
import path from "path"
import { Appointment } from "@/interfaces/appointment"

const filePath = path.join(process.cwd(), "src/lib/appointments.json")

// 🔹 Leer JSON
function readData(): Appointment[] {
  try {
    const data = fs.readFileSync(filePath, "utf-8")
    return JSON.parse(data) as Appointment[]
  } catch (err) {
    return []
  }
}

// 🔹 Guardar JSON
function writeData(data: Appointment[]) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8")
}

export function getAppointments() {
  return readData()
}

export function getAppointmentById(id: string) {
  return readData().find((a) => a.id === id) || null
}

export function addAppointment(appointment: Appointment) {
  const data = readData()
  data.push(appointment)
  writeData(data)
}

export function updateAppointment(id: string, updates: Partial<Appointment>) {
  const data = readData()
  const index = data.findIndex((a) => a.id === id)
  if (index !== -1) {
    data[index] = { ...data[index], ...updates, id }
    writeData(data)
    return data[index]
  }
  return null
}

export function deleteAppointment(id: string) {
  const data = readData()
  const index = data.findIndex((a) => a.id === id)
  if (index !== -1) {
    const deleted = data[index]
    data.splice(index, 1)
    writeData(data)
    return deleted
  }
  return null
}
