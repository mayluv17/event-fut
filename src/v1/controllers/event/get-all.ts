import { messages } from '@/lib/messages.js';
import { parsePaginationQuery } from '@/lib/utils.js';
import { getAllEventsService } from '@/v1/services/event/get-all.js';
import { NextFunction, Request, Response } from 'express';

export async function getAllEvents(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const params = parsePaginationQuery(req.query);
    const data = await getAllEventsService(params);
    res.json(data);
  } catch (error: any) {
    Object.assign(error, { customMessage: messages.event.failedToGetAll });
    next(error);
  }
}
