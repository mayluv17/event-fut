import { AppError } from '@/lib/error.js';
import { formatEventVoteResults } from '@/lib/formatters/event.js';
import { messages } from '@/lib/messages.js';
import { prisma } from '@/lib/prisma.js';

export async function getEventVoteResultsService(id: string) {
  const event = await prisma.event.findUnique({
    where: { id },
    include: {
      votes: { select: { date: true, name: true } },
    },
  });

  if (!event) {
    throw new AppError(messages.event.notFound, 404);
  }

  return formatEventVoteResults(event);
}
