import { model, models, Schema } from "mongoose";
import type { CustomerData } from "@/src/types/assignment4";

const customerSchema = new Schema<CustomerData>(
  {
    fullName: { type: String, required: true, trim: true, minlength: 2, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    contactNo: { type: String, required: true, trim: true, maxlength: 30 },
    notes: { type: String, required: true, trim: true, maxlength: 1000 },
  },
  { collection: "assignment4_customers", timestamps: true },
);

const Assignment4Customer =
  models.Assignment4Customer || model<CustomerData>("Assignment4Customer", customerSchema);

export default Assignment4Customer;
