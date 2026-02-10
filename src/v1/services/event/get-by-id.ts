import { AppError } from '@/lib/error.js';
import { formatEventWithVotes } from '@/lib/formatters/event.js';
import { messages } from '@/lib/messages.js';
import { prisma } from '@/lib/prisma.js';

export async function getEventByIdService(id: string) {
  const event = await prisma.event.findUnique({
    where: { id },
    include: {
      dates: { select: { date: true } },
      votes: { select: { date: true, name: true } },
    },
  });

  if (!event) {
    throw new AppError(messages.event.notFound, 404);
  }

  return formatEventWithVotes(event);
}
