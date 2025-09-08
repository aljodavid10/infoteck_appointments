import { NextResponse } from "next/server"
import { getAppointmentById, updateAppointment, deleteAppointment } from "@/lib/db"

// 🔹 GET una cita por ID
export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params
  const appointment = getAppointmentById(id)

  if (!appointment) {
    return NextResponse.json(
      { error: "Cita no encontrada" },
      { status: 404 }
    )
  }

  return NextResponse.json(appointment)
}

// 🔹 PUT actualizar cita por ID
export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params
  const body = await req.json()

  const updated = updateAppointment(id, {
    ...body,
    date: body.date ? new Date(body.date).toISOString() : undefined,
  })

  if (!updated) {
    return NextResponse.json(
      { error: "Cita no encontrada" },
      { status: 404 }
    )
  }

  return NextResponse.json(updated)
}

// 🔹 DELETE eliminar cita por ID
export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params
  const deleted = deleteAppointment(id)

  if (!deleted) {
    return NextResponse.json(
      { error: "Cita no encontrada" },
      { status: 404 }
    )
  }

  return NextResponse.json({ message: "Cita eliminada con éxito", deleted })
}
