export interface RepairRequest {
  id: string;
  brand: string;
  model: string;
  problem: string;
  userName: string;
  userPhone: string;
  userAddress: string;
  status: "Pending" | "In Progress" | "Completed";
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: "USER" | "ADMIN";
  createdAt: string;
}

export interface Message {
  id: string;
  userId?: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "unread" | "read";
  createdAt: string;
}

// In-memory storage for this demo.
// Note: This will reset on server restart.
export const repairRequests: RepairRequest[] = [];
export const users: User[] = [
  {
    id: "admin-1",
    name: "Admin User",
    email: "admin@repairkaro.com",
    password: "adminpassword", // In a real app, hash this!
    role: "ADMIN",
    createdAt: new Date().toISOString(),
  }
];
export const messages: Message[] = [];
