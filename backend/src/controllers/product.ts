import product from "../models/product";
import { Request, Response, NextFunction } from "express";

export const getProducts = (req: Request, res: Response) => {
  product.find()
    .then((products) => {
      res.status(200).send(products);
    })
    .catch((err) => {
      res.status(500).json({ message: "Error fetching products", error: err });
    });
};

export const createProduct = (req: Request, res: Response) => {
  const { title, image, category, description, price } = req.body;

  product.create({ title, image, category, description, price })
    .then((newProduct) => {
      res.status(201).send(newProduct);
    })
    .catch((err) => {
      res.status(500).send({ message: "Error creating product", error: err });
    });
};