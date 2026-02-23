import mongoose, { Schema } from 'mongoose';

interface IFile {
  fileName: string;
  originalName: string;
}

interface IProduct {
  title: string;
  image: IFile;
  category: string;
  description: string;
  price: number | null;
}

const productSchema = new Schema<IProduct>({ 
  title: {
    type: String,
    minlength: 2,
    maxlength: 30,
    required: true,
    unique: true
  },
  image: {
    type: { fileName: String, originalName: String },
    required: true,
  },
  category: {
    type: String,
    required: true
  },
  description: {
    type: String,
  },
  price: {
    type: Number,
    default: null
  }
}, { versionKey: false });

export default mongoose.model<IProduct>('product', productSchema);
