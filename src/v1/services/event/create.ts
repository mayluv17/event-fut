import { AppError } from '@/lib/error.js';
import { messages } from '@/lib/messages.js';
import { prisma } from '@/lib/prisma.js';
import { CreateEventSchema, createEventSchema } from '@/zod-schemas/event.js';

export async function createEventService(eventData: CreateEventSchema) {
  const { name, description, dates } = eventData;

  const existingEvent = await prisma.event.findFirst({
    where: {
      name,
      dates: {
        some: {
          date: {
            in: dates,
          },
        },
      },
      status: 'ACTIVE',
    },
  });

  if (existingEvent) {
    throw new AppError(messages.event.alreadyExists);
  }

  const event = await prisma.event.create({
    data: {
      name,
      description,
      dates: { create: dates.map((date) => ({ date })) },
    },
  });

  return event;
}
