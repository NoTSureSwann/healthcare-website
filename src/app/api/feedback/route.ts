import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log('Feedback received:', body);
    
    // Simulate DB operation
    return NextResponse.json({ success: true, message: 'Feedback recorded successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process feedback' }, { status: 500 });
  }
}
