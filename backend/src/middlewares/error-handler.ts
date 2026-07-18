import { NextFunction, Request, Response } from 'express';
import { isCelebrateError } from 'celebrate';

const errorHandler = (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (isCelebrateError(err)) {
    const message = err.details.get('body')?.message || 'Ошибка валидации';
    return res.status(400).send({ message });
  }

  let statusCode = 500;
  let message = 'На сервере произошла ошибка';

  if (err instanceof Error) {
    message = err.message;
    if ('statusCode' in err && typeof err.statusCode === 'number') {
      statusCode = err.statusCode;
    }
  }

  return res.status(statusCode).send({ message });
};

export default errorHandler;
