"use client";

import { useState, useCallback } from 'react';
import { handleNetworkRequest, AppError } from '@/lib/error-handling';
import { useToast } from '@/hooks/use-toast';

interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: AppError | null;
}

interface UseApiOptions {
  showErrorToast?: boolean;
  retryAttempts?: number;
  onError?: (error: AppError) => void;
  onSuccess?: (data: any) => void;
}

export function useApi<T = any>(options: UseApiOptions = {}) {
  const { showErrorToast = true, onError, onSuccess } = options;
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });
  const { toast } = useToast();

  const execute = useCallback(async (
    request: () => Promise<Response>,
    context?: Record<string, any>
  ): Promise<T | null> => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const data = await handleNetworkRequest<T>(request, context);
      setState({ data, loading: false, error: null });
      onSuccess?.(data);
      return data;
    } catch (error) {
      const appError = error as AppError;
      setState({ data: null, loading: false, error: appError });
      
      if (showErrorToast) {
        toast({
          title: "Error",
          description: appError.userMessage || appError.message,
          variant: "destructive",
        });
      }
      
      onError?.(appError);
      return null;
    }
  }, [showErrorToast, onError, onSuccess, toast]);

  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null });
  }, []);

  return {
    ...state,
    execute,
    reset,
  };
}

// Specialized hooks for common operations
export function useFormSubmission<T = any>(options: UseApiOptions = {}) {
  const api = useApi<T>({
    showErrorToast: true,
    ...options,
  });

  const submitForm = useCallback(async (
    url: string,
    formData: Record<string, any>,
    method: 'POST' | 'PUT' | 'PATCH' = 'POST'
  ) => {
    return api.execute(() => 
      fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      }),
      { formData, url, method }
    );
  }, [api]);

  return {
    ...api,
    submitForm,
  };
}

export function useDataFetching<T = any>(options: UseApiOptions = {}) {
  const api = useApi<T>({
    showErrorToast: false, // Usually don't show toast for data fetching
    ...options,
  });

  const fetchData = useCallback(async (url: string, params?: Record<string, string>) => {
    const searchParams = params ? new URLSearchParams(params).toString() : '';
    const fullUrl = searchParams ? `${url}?${searchParams}` : url;
    
    return api.execute(() => fetch(fullUrl), { url: fullUrl });
  }, [api]);

  return {
    ...api,
    fetchData,
  };
}