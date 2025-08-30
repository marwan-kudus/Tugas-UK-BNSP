import { z } from 'zod';

export const ContactSchema = z
  .object({
    name: z.string().min(2, 'Nama minimal 2 karakter'),
    email: z.string().email('Email tidak valid'),
    subject: z.string().min(3, 'Subjek minimal 3 karakter'),
    message: z.string().min(10, 'Pesan minimal 10 karakter'),
    website: z.string().optional(), // honeypot
  })
  .refine((v) => !v.website, { message: 'Spam terdeteksi' });
