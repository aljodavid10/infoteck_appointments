// src/app/api/appointments/route.ts
import { NextResponse } from "next/server";
import { getAppointments, addAppointment } from "@/lib/db";
import { Appointment, AppointmentStatus } from "@/interfaces/appointment";

export async function GET() {
  try {
    const appointments = getAppointments();
    return NextResponse.json(appointments);
  } catch (error) {
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validaciones
    if (!body.date) {
      return NextResponse.json({ error: "La fecha es requerida" }, { status: 400 });
    }
    if (!body.description || body.description.trim() === "") {
      return NextResponse.json({ error: "La descripción es requerida" }, { status: 400 });
    }

    const date = new Date(body.date);
    if (isNaN(date.getTime())) {
      return NextResponse.json({ error: "Fecha inválida" }, { status: 400 });
    }

    if (date <= new Date()) {
      return NextResponse.json({ error: "La fecha debe ser futura" }, { status: 400 });
    }

    const newAppointment: Appointment = {
      id: Date.now().toString(), // Generar un ID único (puedes usar una librería como uuid en producción)
      date: date.toISOString(),
      description: body.description,
      status: body.status || AppointmentStatus.PENDING,
      user: body.user || "",
    };

    addAppointment(newAppointment);

    return NextResponse.json(newAppointment, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 });
  }
}