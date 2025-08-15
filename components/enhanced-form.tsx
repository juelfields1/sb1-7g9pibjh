"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useFormSubmission } from '@/hooks/use-api';
import { validateForm, validationRules, ValidationError } from '@/lib/error-handling';
import { useToast } from '@/hooks/use-toast';
import { Loader2, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

// Example form schema
const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function EnhancedContactForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const { toast } = useToast();
  
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  const { submitForm, loading } = useFormSubmission({
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description: "We'll get back to you within 24 hours.",
      });
      form.reset();
      setServerError(null);
    },
    onError: (error) => {
      if (error instanceof ValidationError) {
        // Handle validation errors
        const errors = error.context?.errors || {};
        Object.entries(errors).forEach(([field, message]) => {
          form.setError(field as keyof ContactFormData, { 
            message: message as string 
          });
        });
      } else {
        // Handle server errors
        setServerError(error.userMessage || error.message);
      }
    },
    showErrorToast: false, // We handle errors manually
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      // Client-side validation
      validateForm(data, {
        name: validationRules.required,
        email: (value) => validationRules.required(value) || validationRules.email(value),
        message: (value) => validationRules.required(value) || validationRules.minLength(10)(value),
      });

      setServerError(null);
      await submitForm('https://hook.us1.make.com/vib3r4agr77xtiy5mwd0w86abdyws9xv', data);
    } catch (error) {
      if (error instanceof ValidationError) {
        const errors = error.context?.errors || {};
        Object.entries(errors).forEach(([field, message]) => {
          form.setError(field as keyof ContactFormData, { 
            message: message as string 
          });
        });
      }
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      {serverError && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{serverError}</AlertDescription>
        </Alert>
      )}

      <div>
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          placeholder="What should we call you?"
          {...form.register('name')}
          className={form.formState.errors.name ? 'border-red-500' : ''}
          disabled={loading}
        />
        {form.formState.errors.name && (
          <p className="text-sm text-red-500 mt-1">
            We'd love to know what to call you
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="We'll send your demo details here"
          {...form.register('email')}
          className={form.formState.errors.email ? 'border-red-500' : ''}
          disabled={loading}
        />
        {form.formState.errors.email && (
          <p className="text-sm text-red-500 mt-1">
            We need a valid email to send your demo link
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="message">Tell us about your biggest operational challenge</Label>
        <Textarea
          id="message"
          placeholder="Example: We miss calls after hours and lose bookings..."
          {...form.register('message')}
          className={form.formState.errors.message ? 'border-red-500' : ''}
          rows={4}
          disabled={loading}
        />
        {form.formState.errors.message && (
          <p className="text-sm text-red-500 mt-1">
            Help us understand your needs so we can show you relevant solutions
          </p>
        )}
      </div>

      <Button 
        type="submit" 
        disabled={loading}
        className="w-full neon-button"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Getting your demo ready...
          </>
        ) : (
          'send a message'
        )}
      </Button>
    </form>
  );
}