import product from "../models/product";
import conflictError from "../errors/conflict-error";
import { Request, Response, NextFunction } from "express";

export const getProducts = (req: Request, res: Response, next: NextFunction) => {
  product.find()
    .then((products) => {
      res.status(200).send(products);
    })
    .catch((err) => {
      next(err);
    });
};

export const createProduct = (req: Request, res: Response, next: NextFunction) => {
  const { title, image, category, description, price } = req.body;

  product.create({ title, image, category, description, price })
    .then((newProduct) => {
      res.status(201).send(newProduct);
    })
    .catch((err: any) => {
      if (err && err.message && err.message.includes('E11000')) {
        next(new conflictError('Product already exists'));
      } else {
        next(err);
      }
    });
};