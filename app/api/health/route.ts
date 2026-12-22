import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    framework: 'next',
    timestamp: new Date().toISOString(),
  })
}
