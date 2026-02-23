import { celebrate, Joi, Segments } from 'celebrate';

const productSchema = Joi.object({
  title: Joi.string().required(),
  image: Joi.string().uri().required(),
  category: Joi.string().required(),
  description: Joi.string().required(),
  price: Joi.number().required(),
});

const productRouteValidator = celebrate({ [Segments.BODY]: productSchema });

export default productRouteValidator;
