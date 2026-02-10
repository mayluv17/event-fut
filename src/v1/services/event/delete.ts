import { AppError } from '@/lib/error.js';
import { messages } from '@/lib/messages.js';
import { prisma } from '@/lib/prisma.js';

export async function deleteEventService(id: string) {
  const event = await prisma.event.findFirst({
    where: {
      id,
      status: 'ACTIVE',
    },
  });

  if (!event) {
    throw new AppError(messages.event.notFound, 404);
  }

  await prisma.event.update({
    where: { id },
    data: { status: 'DELETED' },
  });

  return { message: messages.event.deleted };
}
