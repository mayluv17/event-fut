import { messages } from '@/lib/messages.js';
import { RequestParam } from '@/types/misc.js';
import { deleteEventService } from '@/v1/services/event/delete.js';
import { NextFunction, Request, Response } from 'express';

export async function deleteEvent(
  req: Request<RequestParam>,
  res: Response,
  next: NextFunction,
) {
  try {
    const { id } = req.params;
    const result = await deleteEventService(id);
    res.json(result);
  } catch (error: any) {
    Object.assign(error, { customMessage: messages.event.failedToDelete });
    next(error);
  }
}
