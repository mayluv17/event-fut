import { Router } from 'express';
import { createEvent } from '@/v1/controllers/event/create.js';
import { getAllEvents } from '@/v1/controllers/event/get-all.js';
import { eventVote } from '@/v1/controllers/event/vote.js';
import { deleteEvent } from '@/v1/controllers/event/delete.js';

import { cancelEvent } from '@/v1/controllers/event/cancel.js';
import { getEventById } from '@/v1/controllers/event/get-by-id.js';
import { getEventVoteResults } from '@/v1/controllers/event/vote-results.js';

const router: Router = Router();

router.post('/', createEvent);
router.get('/list', getAllEvents);
router.post('/:id/vote', eventVote);
router.delete('/:id', deleteEvent);
router.patch('/:id', cancelEvent);
router.get('/:id', getEventById);
router.get('/:id/results', getEventVoteResults);

export default router;
