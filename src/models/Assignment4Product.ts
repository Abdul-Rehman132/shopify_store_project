import { model, models, Schema } from "mongoose";
import type { ProductData } from "@/src/types/assignment4";

const productSchema = new Schema<ProductData>(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 120 },
    category: { type: String, required: true, trim: true, maxlength: 60 },
    priceUSD: { type: Number, required: true, min: 0.01 },
    stock: { type: Number, required: true, min: 0, validate: Number.isInteger },
    status: { type: String, required: true, enum: ["Active", "Draft", "Archived"] },
  },
  { collection: "assignment4_products", timestamps: true },
);

const Assignment4Product =
  models.Assignment4Product || model<ProductData>("Assignment4Product", productSchema);

export default Assignment4Product;
