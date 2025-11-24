'use client';

import { useEffect, useRef, useState } from 'react';
import { useFormState } from 'react-dom';
import { submitContactForm, type State } from '@/lib/actions';
import { services } from '@/lib/data';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { SubmitButton } from '../submit-button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function ContactSection() {
  const initialState: State = { message: null, errors: {}, recommendations: null, success: false };
  const [state, dispatch] = useFormState(submitContactForm, initialState);
  const [showDialog, setShowDialog] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.success) {
      setShowDialog(true);
      formRef.current?.reset();
    } else if (state.message && state.errors) {
       toast({
        title: "Error",
        description: state.message,
        variant: "destructive",
      });
    }
  }, [state, toast]);
  

  return (
    <>
      <section id="contact" className="py-16 md:py-24 bg-background">
        <div className="container">
          <Card className="max-w-4xl mx-auto shadow-xl">
            <CardHeader className="text-center">
              <CardTitle className="font-headline text-3xl md:text-4xl">Get in Touch</CardTitle>
              <CardDescription className="text-lg mt-2">
                Have a question or a project in mind? Let's talk.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form ref={formRef} action={dispatch} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" name="firstName" placeholder="John" required />
                    {state.errors?.firstName && <p className="text-sm font-medium text-destructive">{state.errors.firstName}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" name="lastName" placeholder="Doe" required />
                    {state.errors?.lastName && <p className="text-sm font-medium text-destructive">{state.errors.lastName}</p>}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" name="email" type="email" placeholder="john.doe@example.com" required />
                  {state.errors?.email && <p className="text-sm font-medium text-destructive">{state.errors.email}</p>}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Contact Number (Optional)</Label>
                    <Input id="phone" name="phone" type="tel" placeholder="+91 12345 67890" />
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="service">Service of Interest</Label>
                    <Select name="service" defaultValue="none">
                      <SelectTrigger id="service">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">Not specified</SelectItem>
                        {services.map((service) => (
                          <SelectItem key={service.slug} value={service.slug}>{service.title}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="query">Your Message</Label>
                  <Textarea id="query" name="query" placeholder="Tell us how we can help you..." rows={5} required />
                   {state.errors?.query && <p className="text-sm font-medium text-destructive">{state.errors.query}</p>}
                </div>
                <SubmitButton size="lg" className="font-bold text-lg bg-accent hover:bg-accent/90">
                  Send Message
                </SubmitButton>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <AlertDialog open={showDialog} onOpenChange={setShowDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="flex justify-center mb-4">
              <CheckCircle className="h-16 w-16 text-green-500" />
            </div>
            <AlertDialogTitle className="text-center font-headline text-2xl">Message Sent Successfully!</AlertDialogTitle>
            <AlertDialogDescription className="text-center text-base">
              {state.message}
              {state.recommendations && state.recommendations.length > 0 && (
                <div className="mt-4 text-left bg-secondary/50 p-4 rounded-lg">
                  <p className="font-bold text-foreground">Our AI also recommends you look into:</p>
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    {state.recommendations.map(rec => <li key={rec}>{services.find(s => s.slug === rec)?.title || rec}</li>)}
                  </ul>
                </div>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setShowDialog(false)} className="w-full">Close</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
