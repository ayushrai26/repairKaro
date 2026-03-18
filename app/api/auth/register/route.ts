import { NextResponse } from "next/server";
import { users, User } from "@/lib/data";

export async function POST(request: Request) {
  try {
    const { name, email, password } = await request.json();

    if (users.find((u) => u.email === email)) {
      return NextResponse.json(
        { error: "User already exists" },
        { status: 400 }
      );
    }

    const newUser: User = {
      id: Math.random().toString(36).substring(7),
      name,
      email,
      password, // In a real app, hash this!
      role: "USER",
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
