// Error handling utilities and types
export abstract class AppError extends Error {
  code?: string;
  statusCode?: number;
  userMessage?: string;
  context?: Record<string, any>;
  retryable?: boolean;
}

// Custom error classes
export class NetworkError extends AppError {
  code = 'NETWORK_ERROR';
  statusCode = 0;
  retryable = true;
  
  constructor(message: string, public context?: Record<string, any>) {
    super(message);
    this.name = 'NetworkError';
    this.userMessage = 'Can\'t reach our servers right now. Check your internet connection or try again in a moment.';
  }
}

export class APIError extends AppError {
  retryable: boolean;
  
  constructor(
    message: string,
    public statusCode: number,
    public code?: string,
    public context?: Record<string, any>
  ) {
    super(message);
    this.name = 'APIError';
    this.retryable = statusCode >= 500; // Server errors are retryable
    this.userMessage = this.getUserMessage();
  }
  
  private getUserMessage(): string {
    if (this.statusCode >= 500) {
      return 'Our servers are having trouble right now. Please try again in a moment, or call us at (773)-554-4384.';
    }
    if (this.statusCode === 404) {
      return 'We couldn\'t find what you\'re looking for. Let us help you directly - contact us below.';
    }
    if (this.statusCode === 403) {
      return 'This section isn\'t available right now. Our team can help you access what you need.';
    }
    if (this.statusCode === 401) {
      return 'We need to verify your identity first. Please log in to continue.';
    }
    if (this.statusCode >= 400) {
      return 'Something in your request needs fixing. Check the details below and try again.';
    }
    return 'Something unexpected happened. Your information is safe - please try again or contact us for help.';
  }
}

export class ValidationError extends AppError {
  code = 'VALIDATION_ERROR';
  retryable = false;
  
  constructor(
    message: string,
    public field?: string,
    public context?: Record<string, any>
  ) {
    super(message);
    this.name = 'ValidationError';
    this.userMessage = message;
  }
}

// Error logging service
class ErrorLogger {
  private endpoint = '/api/errors';
  
  async logError(error: AppError | Error, context?: Record<string, any>) {
    try {
      const errorData = {
        name: error.name,
        message: error.message,
        stack: error.stack,
        timestamp: new Date().toISOString(),
        url: typeof window !== 'undefined' ? window.location.href : '',
        userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : '',
        context: {
          ...('context' in error ? error.context : {}),
          ...context
        },
        ...(error instanceof AppError && {
          code: error.code,
          statusCode: error.statusCode,
          retryable: error.retryable
        })
      };

      // In development, log to console
      if (process.env.NODE_ENV === 'development') {
        console.error('Error logged:', errorData);
        return;
      }

      // In production, send to logging service
      await fetch(this.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(errorData),
      });
    } catch (loggingError) {
      // Fallback: log to console if logging service fails
      console.error('Failed to log error:', loggingError);
      console.error('Original error:', error);
    }
  }
}

export const errorLogger = new ErrorLogger();

// Retry utility
export async function retryWithExponentialBackoff<T>(
  fn: () => Promise<T>,
  maxRetries = 3,
  baseDelay = 1000
): Promise<T> {
  let lastError: Error;
  
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      
      // Don't retry if it's not a retryable error
      if (error instanceof AppError && !error.retryable) {
        throw error;
      }
      
      // Don't wait after the last attempt
      if (attempt === maxRetries) {
        break;
      }
      
      // Exponential backoff with jitter
      const delay = baseDelay * Math.pow(2, attempt) + Math.random() * 1000;
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
  
  throw lastError;
}

// Network error handler
export async function handleNetworkRequest<T>(
  request: () => Promise<Response>,
  context?: Record<string, any>
): Promise<T> {
  try {
    const response = await retryWithExponentialBackoff(request);
    
    if (!response.ok) {
      throw new APIError(
        `Request failed with status ${response.status}`,
        response.status,
        response.statusText,
        context
      );
    }
    
    // Check if the response contains JSON
    const contentType = response.headers.get('Content-Type') || '';
    if (contentType.includes('application/json')) {
      try {
        return await response.json();
      } catch (error) {
        if (error instanceof SyntaxError) {
          // Content-Type claimed JSON but body isn't valid JSON
          // Consume the response as text and return null
          await response.text();
          return null as T;
        }
        throw error;
      }
    } else {
      // For non-JSON responses (like plain text "Accepted"), consume the stream and return null
      await response.text();
      return null as T;
    }
  } catch (error) {
    if (error instanceof TypeError && error.message.includes('fetch')) {
      const networkError = new NetworkError('Network request failed', context);
      errorLogger.logError(networkError);
      throw networkError;
    }
    
    if (error instanceof AppError) {
      errorLogger.logError(error);
      throw error;
    }
    
    const unknownError = new Error(`Unknown error: ${error}`);
    errorLogger.logError(unknownError, context);
    throw unknownError;
  }
}

// Form validation helper
export function validateForm(data: Record<string, any>, rules: Record<string, (value: any) => string | null>) {
  const errors: Record<string, string> = {};
  
  for (const [field, rule] of Object.entries(rules)) {
    const error = rule(data[field]);
    if (error) {
      errors[field] = error;
    }
  }
  
  if (Object.keys(errors).length > 0) {
    throw new ValidationError('Form validation failed', undefined, { errors });
  }
  
  return data;
}

// Common validation rules
export const validationRules = {
  required: (value: any) => !value ? 'This field is required' : null,
  email: (value: string) => 
    value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) 
      ? 'Please enter a valid email address' 
      : null,
  minLength: (min: number) => (value: string) => 
    value && value.length < min 
      ? `Must be at least ${min} characters long` 
      : null,
  phone: (value: string) => 
    value && !/^\+?[\d\s\-\(\)]{10,}$/.test(value) 
      ? 'Please enter a valid phone number' 
      : null,
};