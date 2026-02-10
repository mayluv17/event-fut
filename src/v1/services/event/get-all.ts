import { Prisma } from '@/generated/prisma/client.js';
import { formatEvent } from '@/lib/formatters/event.js';
import { prisma } from '@/lib/prisma.js';

type GetAllEventsParams = {
  page: number;
  limit: number;
  search?: string;
  numberStarts: number;
};

export async function getAllEventsService(params: GetAllEventsParams) {
  const where: Prisma.EventWhereInput = {};

  if (params.search) {
    where.OR = [
      { name: { contains: params.search, mode: 'insensitive' } },
      { description: { contains: params.search, mode: 'insensitive' } },
    ];
  }

  const [events, meta] = await prisma.event
    .paginate({
      where,
    })
    .withPages({ limit: params.limit, page: params.page });

  return {
    events: events.map(formatEvent),
    meta: { ...meta, numberStarts: params.numberStarts },
  };
}
