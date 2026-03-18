import { NextResponse } from "next/server";
import { messages, Message } from "@/lib/data";
import { isAdmin, getSession } from "@/lib/auth";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }
  return NextResponse.json(messages);
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const user = await getSession();

    const newMessage: Message = {
      id: Math.random().toString(36).substring(7),
      userId: user?.id,
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
      status: "unread",
      createdAt: new Date().toISOString(),
    };

    messages.push(newMessage);
    return NextResponse.json({ success: true, message: newMessage });
  } catch (error) {
    return NextResponse.json({ error: "Failed to send message" }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  try {
    const { id, status } = await request.json();
    const index = messages.findIndex((m) => m.id === id);
    if (index !== -1) {
      messages[index].status = status;
      return NextResponse.json({ success: true });
    }
    return NextResponse.json({ error: "Message not found" }, { status: 404 });
  } catch (error) {
    return NextResponse.json({ error: "Update failed" }, { status: 400 });
  }
}
