import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Section } from '@/components/Section';
import { profile } from '@/constants';

const schema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email'),
  message: z.string().min(10, 'Message should be at least 10 characters'),
});
type Values = z.infer<typeof schema>;

// No backend needed: submitting opens the visitor's email app with the message filled in.
export const Contact = () => {
  const form = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { name: '', email: '', message: '' } });

  const onSubmit = (v: Values) => {
    const subject = encodeURIComponent(`Portfolio message from ${v.name}`);
    const body = encodeURIComponent(`${v.message}\n\n${v.name} (${v.email})`);
    window.location.assign(`mailto:${profile.email}?subject=${subject}&body=${body}`);
  };

  return (
    <Section id='contact' title="Let's talk">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className='max-w-xl space-y-4'>
          <FormField control={form.control} name='name' render={({ field }) => (
            <FormItem><FormLabel>Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name='email' render={({ field }) => (
            <FormItem><FormLabel>Email</FormLabel><FormControl><Input type='email' {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name='message' render={({ field }) => (
            <FormItem><FormLabel>Message</FormLabel><FormControl><Textarea rows={5} {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <Button type='submit'>Send message</Button>
        </form>
      </Form>
    </Section>
  );
};
