import Ticket from "@/app/(models)/Ticket";
import { connectDB } from "@/lib/mongoose";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();
    const ticketData = body.formData;
    await Ticket.create(ticketData);
    
    return NextResponse.json({ message: "Ticket created successfully" }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create ticket" }, { status: 500 });
  }
}

export async function GET() {
  try {
    await connectDB();
    const tickets = await Ticket.find();
    return NextResponse.json({ tickets }, { status: 200 });
  } catch (error) {
    console.error("Failed to fetch tickets:", error);
    return NextResponse.json({ error: "Failed to fetch tickets" }, { status: 500 });
  }
}