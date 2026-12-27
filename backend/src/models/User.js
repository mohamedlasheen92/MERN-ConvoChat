import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken'
import ENV from "../utils/env.js";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Username is required."],
      trim: true,
      minlength: [3, "Username must be at least 3 characters long."],
      maxlength: [20, "Username cannot be longer than 20 characters."],
    },
    email: {
      type: String,
      required: [true, "Email is required."],
    },
    password: {
      type: String,
      required: [true, "Password is required."],
      minlength: [5, "Password must be at least 5 characters long."],
    },
    profilePic: {
      type: String,
      default: "",
    },
  },
  { timestamps: true },
);

userSchema.pre("save", async function () {
  console.log(this);
  if (!this.isModified("password")) return;

  const hashedPassword = await bcrypt.hash(this.password, +ENV.SALT);
  this.password = hashedPassword;
});
userSchema.methods.comparePassword = async function (plainPassword) {
  return bcrypt.compare(plainPassword, this.password);
}

const User = mongoose.model("User", userSchema);

export default User;
