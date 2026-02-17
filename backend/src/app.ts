import cors from 'cors';
import express, { ErrorRequestHandler } from 'express';
import { quizRouter } from './routes/quiz';

export const createServer = () => {
  const app = express();

  app.use(
    cors({
      origin: process.env.CLIENT_ORIGIN?.split(',') ?? '*',
      credentials: true,
    })
  );
  app.use(express.json({ limit: '2mb' }));

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.use('/api/quiz', quizRouter);

  const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
    console.error(error);
    res.status(500).json({
      message: 'Unexpected server error while generating quiz',
    });
  };

  app.use(errorHandler);

  return app;
};
