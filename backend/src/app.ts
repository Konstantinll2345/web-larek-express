import cors from 'cors';
import dotenv from 'dotenv';
import express, { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import path from 'path';

import { DB_ADDRESS, ORIGIN_ALLOW, PORT } from './config';
import { errorHandler } from './middlewares/error-handler';
import { errorLogger, requestLogger } from './middlewares/logger';
import orderRouter from './routes/order';
import productRouter from './routes/product';


dotenv.config();

const app = express();


mongoose.connect(DB_ADDRESS)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));


app.use(cors({ origin: ORIGIN_ALLOW, credentials: true }));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(requestLogger);

app.use('/images', express.static(path.join(__dirname, '../images')));

app.use('/product', productRouter);
app.use('/order', orderRouter);

app.use((req: Request, res: Response, next: NextFunction) => {
  res.status(404).send({ message: 'Маршрут не найден' });
});

app.use(errorLogger);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});