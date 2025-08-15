import { NextRequest, NextResponse } from 'next/server';

// Simple error logging endpoint
export async function POST(request: NextRequest) {
  try {
    const errorData = await request.json();
    
    // In production, you would send this to your logging service
    // Examples: Sentry, LogRocket, Datadog, etc.
    console.error('Client Error:', {
      ...errorData,
      timestamp: new Date().toISOString(),
      ip: request.ip || request.headers.get('x-forwarded-for'),
      userAgent: request.headers.get('user-agent')
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to log client error:', error);
    return NextResponse.json(
      { error: 'Logging failed' },
      { status: 500 }
    );
  }
}