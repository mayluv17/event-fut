import { messages } from '@/lib/messages.js';
import { RequestParam } from '@/types/misc.js';
import { cancelEventService } from '@/v1/services/event/cancel.js';
import { NextFunction, Request, Response } from 'express';

export async function cancelEvent(
  req: Request<RequestParam>,
  res: Response,
  next: NextFunction,
) {
  try {
    const { id } = req.params;
    const result = await cancelEventService(id);
    res.json(result);
  } catch (error: any) {
    Object.assign(error, { customMessage: messages.event.failedToCancel });
    next(error);
  }
}
