import User from "../models/User.js";
import ENV from "../utils/env.js";
import { generateToken } from "../utils/generateToken.js";
import nodemailer from "nodemailer";
import sendEmail, { helloTemplate } from "../utils/SendEmail.js";

const signup = async (req, res, next) => {
  try {
    const newUser = await User.create(req.body);
    const token = generateToken(newUser._id, res);

    try {
      await sendEmail({
        email: newUser.email,
        subject: 'Welcome to ConvoChat Application',
        html: helloTemplate(newUser.fullName),
      });
      console.log('Email Send Successfully');
    } catch (err) {
      console.log('ERROR IN SENDING THE WELCOME EMAIL');
      console.log(err);
    }



    return res.status(201).json({
      message: "User Created Successfully",
      data: newUser,
      token,
    });
  } catch (error) {
    console.log("Error in signup service: ", error);
    return res.status(500).json({ errors: [{ msg: error.message }] });
  }
};

export { signup };