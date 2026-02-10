import { z } from 'zod';
import { messages } from '../lib/messages.js';

export const createEventSchema = z.object({
  name: z.string().min(1, { error: messages.validation.required('Name') }),
  description: z.string().optional(),
  dates: z
    .array(z.iso.date(), { error: messages.validation.required('Dates') })
    .min(1, { error: messages.validation.arrayMin('Dates', 1) }),
});

export type CreateEventSchema = z.infer<typeof createEventSchema>;
export type EventVoteSchema = z.infer<typeof eventVoteSchema>;

export const eventVoteSchema = z.object({
  name: z.string().min(1, { error: messages.validation.required('Name') }),
  votes: z
    .array(z.iso.date(), { error: messages.validation.required('Votes') })
    .min(1, { error: messages.validation.arrayMin('Votes', 1) }),
});
