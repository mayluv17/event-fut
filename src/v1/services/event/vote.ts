import { AppError } from '@/lib/error.js';
import { formatEventWithVotes } from '@/lib/formatters/event.js';
import { messages } from '@/lib/messages.js';
import { prisma } from '@/lib/prisma.js';
import { EventVoteSchema } from '@/zod-schemas/event.js';

export async function voteService(
  id: string,
  { votes, name }: EventVoteSchema,
) {
  const event = await prisma.event.findUnique({
    where: { id },
    include: {
      dates: { select: { date: true } },
    },
  });

  if (!event) {
    throw new AppError(messages.event.notFound);
  }

  const eventDates = event.dates.map((d) => d.date);

  const eventDateSet = new Set(eventDates);

  const invalidVotes = votes.filter((v) => !eventDateSet.has(v));

  if (invalidVotes.length > 0) {
    throw new AppError(messages.event.invalidVoteDates);
  }

  await prisma.eventVote.createMany({
    data: votes.map((date) => ({
      eventId: event.id,
      date,
      name,
    })),
    skipDuplicates: true,
  });

  const updatedEvent = await prisma.event.findUnique({
    where: { id },
    include: {
      dates: { select: { date: true } },
      votes: { select: { date: true, name: true } },
    },
  });

  const formattedEvent = formatEventWithVotes(updatedEvent!);
  return formattedEvent;
}
