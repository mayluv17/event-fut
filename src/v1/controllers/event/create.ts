import { validateForm } from '@/lib/form-validator.js';
import { messages } from '@/lib/messages.js';
import { createEventService } from '@/v1/services/event/create.js';
import { createEventSchema } from '@/zod-schemas/event.js';
import { NextFunction, Request, Response } from 'express';

export async function createEvent(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const result = await validateForm(req.body, createEventSchema);

    if (!result.success) {
      return res.status(400).json(result);
    }

    const event = await createEventService(result.data);

    res.json({ id: event.id });
  } catch (error: any) {
    Object.assign(error, { customMessage: messages.event.failedToCreate });
    next(error);
  }
}
