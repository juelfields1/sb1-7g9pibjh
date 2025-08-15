import { NextRequest, NextResponse } from 'next/server';
import { APIError, ValidationError, errorLogger } from '@/lib/error-handling';

// Rate limiting (simple in-memory store - use Redis in production)
const rateLimitStore = new Map();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 5;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const userRequests = rateLimitStore.get(ip) || [];
  
  // Remove old requests outside the window
  const validRequests = userRequests.filter((timestamp: number) => 
    now - timestamp < RATE_LIMIT_WINDOW
  );
  
  if (validRequests.length >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }
  
  validRequests.push(now);
  rateLimitStore.set(ip, validRequests);
  return true;
}

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const clientIP = request.ip || request.headers.get('x-forwarded-for') || 'unknown';
    
    // Check rate limit
    if (!checkRateLimit(clientIP)) {
      const error = new APIError('Rate limit exceeded', 429, 'RATE_LIMIT_EXCEEDED');
      await errorLogger.logError(error, { clientIP });
      
      return NextResponse.json(
        { 
          error: 'Too many requests',
          message: error.userMessage 
        },
        { status: 429 }
      );
    }

    // Parse and validate request body
    let body;
    try {
      body = await request.json();
    } catch (parseError) {
      const error = new ValidationError('Invalid JSON in request body');
      await errorLogger.logError(error, { clientIP });
      
      return NextResponse.json(
        { 
          error: 'Invalid request',
          message: error.userMessage 
        },
        { status: 400 }
      );
    }

    // Validate required fields
    const { name, email, message } = body;
    const errors: Record<string, string> = {};

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters long';
    }

    if (!email || typeof email !== 'string' || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!message || typeof message !== 'string' || message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters long';
    }

    if (Object.keys(errors).length > 0) {
      const error = new ValidationError('Form validation failed', undefined, { errors });
      await errorLogger.logError(error, { clientIP, body });
      
      return NextResponse.json(
        { 
          error: 'Validation failed',
          message: 'Please check your input and try again',
          errors 
        },
        { status: 400 }
      );
    }

    // Simulate processing delay and potential failure
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Simulate random server errors (remove in production)
    if (process.env.NODE_ENV === 'development' && Math.random() < 0.1) {
      const error = new APIError('Database connection failed', 500, 'DATABASE_ERROR');
      await errorLogger.logError(error, { clientIP, body });
      
      return NextResponse.json(
        { 
          error: 'Server error',
          message: error.userMessage 
        },
        { status: 500 }
      );
    }

    // In a real application, you would:
    // 1. Save to database
    // 2. Send email notification
    // 3. Add to CRM system
    
    console.log('Contact form submission:', {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: message.trim(),
      timestamp: new Date().toISOString(),
      clientIP
    });

    return NextResponse.json({
      success: true,
      message: 'Message sent successfully! We\'ll get back to you within 24 hours.'
    });

  } catch (error) {
    // Log unexpected errors
    await errorLogger.logError(error as Error, { 
      endpoint: '/api/contact',
      method: 'POST'
    });

    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: 'An unexpected error occurred. Please try again later.' 
      },
      { status: 500 }
    );
  }
}

// Handle unsupported methods
export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  );
}