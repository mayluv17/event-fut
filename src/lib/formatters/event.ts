import { Event, EventDate, EventVote } from '@/generated/prisma/client.js';

export function formatEvent(event: Event) {
  return {
    id: event.id,
    name: event.name,
    description: event.description,
    status: event.status,
    createdAt: event.createdAt,
  };
}

export function formatEventWithVotes(
  event: Event & { dates: Partial<EventDate>[]; votes: Partial<EventVote>[] },
) {
  const dates = event.dates.map((d: any) => d.date);

  const votes = groupVotesByDate(event.votes);

  return {
    id: event.id,
    name: event.name,
    description: event.description,
    dates,
    votes,
    status: event.status,
    createdAt: event.createdAt,
  };
}

export function formatEventVoteResults(
  event: Event & { votes: Partial<EventVote>[] },
) {
  const votes = groupVotesByDate(event.votes);
  return {
    id: event.id,
    name: event.name,
    description: event.description,
    suitableDates: votes,
    status: event.status,
    createdAt: event.createdAt,
  };
}

function groupVotesByDate(items: Partial<EventVote>[]) {
  // Group votes by date
  const votesMap = items.reduce((acc: Record<string, string[]>, vote: any) => {
    const key = vote.date;

    if (!acc[key]) {
      acc[key] = [];
    }

    acc[key].push(vote.name);
    return acc;
  }, {});

  // 2. Convert map → array
  const votes = Object.entries(votesMap).map(([date, people]) => ({
    date,
    people,
  }));

  return votes;
}
