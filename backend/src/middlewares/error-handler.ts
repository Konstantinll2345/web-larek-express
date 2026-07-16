import { NextFunction, Request, Response } from 'express';
import { isCelebrateError } from 'celebrate';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  if (isCelebrateError(err)) {
    const message = err.details.get('body')?.message || 'Ошибка валидации';
    return res.status(400).send({ message });
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || 'На сервере произошла ошибка';

  res.status(statusCode).send({ message });
};