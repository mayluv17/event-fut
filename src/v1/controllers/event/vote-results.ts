import { messages } from '@/lib/messages.js';
import { RequestParam } from '@/types/misc.js';
import { getEventVoteResultsService } from '@/v1/services/event/vote-results.js';
import { NextFunction, Request, Response } from 'express';

export async function getEventVoteResults(
  req: Request<RequestParam>,
  res: Response,
  next: NextFunction,
) {
  try {
    const { id } = req.params;
    const event = await getEventVoteResultsService(id);
    res.json(event);
  } catch (error: any) {
    Object.assign(error, { customMessage: messages.event.failedToGetEvent });
    next(error);
  }
}
