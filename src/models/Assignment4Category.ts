import { model, models, Schema } from "mongoose";
import type { CategoryData } from "@/src/types/assignment4";

const categorySchema = new Schema<CategoryData>(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
    slug: { type: String, required: true, trim: true, lowercase: true, maxlength: 100 },
    description: { type: String, required: true, trim: true, maxlength: 500 },
    activeStatus: { type: Boolean, required: true },
  },
  { collection: "assignment4_categories", timestamps: true },
);

categorySchema.index({ slug: 1 }, { unique: true });

const Assignment4Category =
  models.Assignment4Category || model<CategoryData>("Assignment4Category", categorySchema);

export default Assignment4Category;
