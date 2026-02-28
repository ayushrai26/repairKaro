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

// In-memory storage for this demo.
// Note: This will reset on server restart.
export const repairRequests: RepairRequest[] = [];
