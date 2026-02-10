import express, {
  Request,
  Response,
  Express,
  NextFunction,
  Router,
} from 'express';
import cors from 'cors';
import { authRequest } from './middleware/auth.js';
import eventRouter from './routes/event.js';
import { AppError } from './lib/error.js';

const app: Express = express();
const router: Router = express.Router();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use(authRequest);
router.use('/event', eventRouter);
app.use('/api/v1', router);

app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      message: err.message,
    });
  }

  const status =
    typeof err.statusCode === 'number'
      ? err.statusCode
      : typeof err.code === 'number' && err.code >= 400 && err.code < 600
        ? err.code
        : 500;

  return res.status(status).json({
    message: err.customMessage || err.message || 'Internal Server Error',
  });
});

export default app;
