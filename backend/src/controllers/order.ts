import { NextFunction, Request, Response } from 'express';
import { faker } from '@faker-js/faker';
import Product from '../models/product';
import BadRequestError from '../errors/bad-request-error';

const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  const { total, items } = req.body;

  try {
    if (!Array.isArray(items) || items.length === 0) {
      throw new BadRequestError('Список товаров должен быть непустым массивом');
    }

    const products = await Product.find({ _id: { $in: items } });
    if (products.length !== items.length) {
      throw new BadRequestError('Один или несколько товаров не найдены');
    }

    const hasNullPrice = products.some((product) => product.price === null);
    if (hasNullPrice) {
      throw new BadRequestError('Один из товаров не продаётся (цена не установлена)');
    }

    const calculatedTotal = products.reduce((sum, p) => sum + (p.price || 0), 0);
    if (calculatedTotal !== total) {
      throw new BadRequestError('Общая сумма заказа не совпадает со стоимостью товаров');
    }

    const orderId = faker.string.uuid();
    res.status(201).send({ id: orderId, total });
  } catch (err) {
    next(err);
  }
};

export default createOrder;
