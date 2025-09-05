import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ message: "API Works!" });
}

// 可选: 添加其他方法 (POST/PUT/DELETE)
export async function POST(request: Request) {
  const data = await request.json();
  return NextResponse.json({ received: data });
}
