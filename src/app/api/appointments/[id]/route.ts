import { NextResponse } from "next/server";
import { updateAppointment } from "@/services/appointmentsService";

export async function PUT(req: Request, context: unknown) {
  try {
    const { params } = context as { params: { id: string } };

    const body = await req.json();
    const updated = updateAppointment(params.id, {
      date: body.date ? new Date(body.date) : undefined,
      description: body.description,
      status: body.status,
    });

    return NextResponse.json(updated);
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json({ error: "Error desconocido" }, { status: 400 });
  }
}
