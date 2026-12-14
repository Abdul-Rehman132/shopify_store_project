import { Document, Schema, model, models } from "mongoose";

export interface UserDocument extends Document {
  name: string;
  ContactNo: string;
  email: string;
  password: string;
}

const userSchema = new Schema<UserDocument>(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    ContactNo: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
    },
    password: { type: String, required: true, select: false },
  },
  { collection: "users", timestamps: true },
);

const User = models.User || model<UserDocument>("User", userSchema, "users");

export default User;
