import { check } from "express-validator";
import User from "../models/User.js";
import validatorMiddleware from "../middlewares/validatorMiddleware.js";

export const signupValidator = [
  check('fullName')
    .notEmpty().withMessage("Username is required.")
    .isLength({ min: 3, max: 20 }).withMessage("Username must be between 3 and 20 characters long."),
  check("email")
    .notEmpty().withMessage("Email is required.")
    .isEmail().withMessage("Invalid Email.")
    .custom(async (emailInput) => {
      const isExist = await User.findOne({ email: emailInput });
      if (isExist) {
        throw new Error("Email is already in use.");
      }
      return true;
    }),
  check('password')
    .notEmpty().withMessage("Password is required.")
    .isLength({ min: 5 }).withMessage("Password must be at least 5 characters long.")
    .custom((passwordInput, { req }) => {
      if (passwordInput !== req.body.confirmPassword) {
        throw new Error("Passwords do not match.");
      }
      return true;
    }),
  check("confirmPassword")
    .notEmpty().withMessage("Confirm password is required.")
  ,

  validatorMiddleware
]

export const loginValidator = [
  check("email")
    .notEmpty().withMessage("Email is required.")
    .isEmail().withMessage("Invalid Email."),
  check('password')
    .notEmpty().withMessage("Password is required."),

  validatorMiddleware

]