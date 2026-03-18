import { cookies } from "next/headers";
import { users, User } from "./data";

export async function getSession(): Promise<User | null> {
  const cookieStore = await cookies();
  const sessionData = cookieStore.get("session")?.value;

  if (!sessionData) return null;

  try {
    const { userId } = JSON.parse(sessionData);
    const user = users.find((u) => u.id === userId);
    return user || null;
  } catch {
    return null;
  }
}

export async function isAdmin(): Promise<boolean> {
  const user = await getSession();
  return user?.role === "ADMIN";
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}
