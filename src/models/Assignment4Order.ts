import { model, models, Schema } from "mongoose";
import type { OrderData } from "@/src/types/assignment4";

const orderSchema = new Schema<OrderData>(
  {
    customerName: { type: String, required: true, trim: true, maxlength: 120 },
    orderCode: { type: String, required: true, trim: true, uppercase: true, maxlength: 40 },
    totalUSD: { type: Number, required: true, min: 0.01 },
    status: {
      type: String,
      required: true,
      enum: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"],
    },
  },
  { collection: "assignment4_orders", timestamps: true },
);

orderSchema.index({ orderCode: 1 }, { unique: true });

const Assignment4Order =
  models.Assignment4Order || model<OrderData>("Assignment4Order", orderSchema);

export default Assignment4Order;
