import { messages } from '@/lib/messages.js';
import { RequestParam } from '@/types/misc.js';
import { getEventByIdService } from '@/v1/services/event/get-by-id.js';
import { NextFunction, Request, Response } from 'express';

export async function getEventById(
  req: Request<RequestParam>,
  res: Response,
  next: NextFunction,
) {
  try {
    const { id } = req.params;
    const event = await getEventByIdService(id);
    res.json(event);
  } catch (error: any) {
    Object.assign(error, { customMessage: messages.event.failedToGetEvent });
    next(error);
  }
}
