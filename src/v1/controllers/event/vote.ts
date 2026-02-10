import { validateForm } from '@/lib/form-validator.js';
import { messages } from '@/lib/messages.js';
import { RequestParam } from '@/types/misc.js';
import { voteService } from '@/v1/services/event/vote.js';
import { eventVoteSchema } from '@/zod-schemas/event.js';
import { NextFunction, Request, Response } from 'express';

export async function eventVote(
  req: Request<RequestParam>,
  res: Response,
  next: NextFunction,
) {
  try {
    const { id } = req.params;

    const result = await validateForm(req.body, eventVoteSchema);

    if (!result.success) {
      return res.status(400).json(result);
    }

    const voteData = await voteService(id, result.data);

    res.json(voteData);
  } catch (error: any) {
    Object.assign(error, { customMessage: messages.event.failedToVote });
    next(error);
  }
}
