import { NextFunction, Request, Response } from 'express';
import { Error as MongooseError } from 'mongoose';
import { faker } from '@faker-js/faker';
import Product from '../models/product';
import BadRequest from '../errors/bad-request-error';

const errorMessage = 'Ошибка валидации данных при создании заказа'

interface IOrder {
  payment: 'card' | 'online',
  email: String,
  phone: String,
  address: String,
  total: Number,
  items: string[]
}

async function validateOrder(order: IOrder) {
  const itemsId = order.items;
  const products = await Product.find({
    _id: { $in: itemsId.map((id) => String(id)) },
    price: { $ne: null },
  }).exec().catch(() => {
    throw new BadRequest(errorMessage);
  });

  if (products.length !== order.items.length) {
    throw new BadRequest(errorMessage);
  }

  const total = products.reduce((sum, product) => sum + (product.price ?? 0), 0);

  if (order.total !== total) {
    throw new BadRequest(errorMessage);
  }
}

const postOrder = async (req: Request, res: Response, next: NextFunction) => {
  const order = req.body;
  try {
    await validateOrder(order);
    const id = faker.database.mongodbObjectId();
    return res.status(201).send({ id, total: order.total });
  } catch (error: unknown) {
    if (error instanceof BadRequest) {
      return next(error);
    }
    if (error instanceof MongooseError.ValidationError) {
      return next(new BadRequest(error.message));
    }
    return next(error);
  }
};

export default postOrder;
