import { NextResponse } from 'next/server';
import { repairRequests, RepairRequest } from '@/lib/data';
import { isAdmin } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const newRequest: RepairRequest = {
      id: Math.random().toString(36).substring(7),
      ...data,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    repairRequests.push(newRequest);
    console.log('New repair request added:', newRequest);
    return NextResponse.json({ success: true, request: newRequest });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to process request' }, { status: 400 });
  }
}

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }
  return NextResponse.json(repairRequests);
}

export async function PATCH(request: Request) {
    if (!(await isAdmin())) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }
    try {
        const { id, status } = await request.json();
        const index = repairRequests.findIndex(r => r.id === id);
        if (index !== -1) {
            repairRequests[index].status = status;
            return NextResponse.json({ success: true, request: repairRequests[index] });
        }
        return NextResponse.json({ success: false, error: 'Request not found' }, { status: 404 });
    } catch (error) {
        return NextResponse.json({ success: false, error: 'Failed' }, { status: 400 });
    }
}
