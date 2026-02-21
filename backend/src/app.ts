import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import cors from 'cors';
import { errors } from 'celebrate';
import productRouter from './routes/product';
import orderRouter from './routes/order';
import orderRouteValidator from './middlewares/orderValidating';
import { errorHandling } from './middlewares/errorHandling';
import { requestLogger, errorLogger } from './middlewares/logger';

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(cors());

mongoose.connect('mongodb://127.0.0.1:27017/weblarek');

app.use(requestLogger);
app.use('/product', productRouter);
app.use('/order', orderRouteValidator, orderRouter);
app.use(errorLogger);
app.use(errors());
app.use(errorHandling);

app.listen(3000, () => { console.log('dfsjfdaadfas'); });