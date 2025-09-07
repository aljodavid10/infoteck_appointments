import { NextResponse } from "next/server";
import { getAppointments, createAppointment } from "@/services/appointmentsService";

export async function GET() {
  return NextResponse.json(getAppointments());
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const appointment = createAppointment(new Date(body.date), body.description);
    return NextResponse.json(appointment, { status: 201 });
} catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json({ error: "Error desconocido" }, { status: 400 });
  }
}
