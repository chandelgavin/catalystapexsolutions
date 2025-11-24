'use server';

import { z } from 'zod';
import { getPersonalizedRecommendations } from '@/ai/flows/personalized-service-recommendations';

const FormSchema = z.object({
  firstName: z.string().min(2, { message: 'First name must be at least 2 characters.' }),
  lastName: z.string().min(2, { message: 'Last name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phone: z.string().optional(),
  service: z.enum(['sourcing', 'warehousing', 'import', 'export', 'none']),
  query: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

export type State = {
  errors?: {
    firstName?: string[];
    lastName?: string[];
    email?: string[];
    phone?: string[];
    service?: string[];
    query?: string[];
  };
  message?: string | null;
  recommendations?: string[] | null;
  success?: boolean;
};

export async function submitContactForm(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = FormSchema.safeParse({
    firstName: formData.get('firstName'),
    lastName: formData.get('lastName'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    service: formData.get('service'),
    query: formData.get('query'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Failed to send message. Please check the form.',
      success: false,
    };
  }

  const { query, service } = validatedFields.data;

  try {
    const fullQuery = `Service of interest: ${service}. User message: ${query}`;
    const result = await getPersonalizedRecommendations({ query: fullQuery });
    
    // In a real app, you would send an email here.
    // For example: await sendEmail({ ...validatedFields.data });
    
    const otherRecommendations = result.recommendations.filter(rec => rec.toLowerCase() !== service);

    return {
      message: 'Thank you for your message! We will get back to you shortly.',
      recommendations: otherRecommendations,
      success: true,
    };
  } catch (error) {
    console.error('AI recommendation error:', error);
    return {
      message: 'Your message was sent, but we encountered an issue with our AI assistant. We will review your request manually.',
      success: true, // The form submission itself succeeded.
    };
  }
}
