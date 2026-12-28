import User from "../models/User.js";
import cloudinary from "../utils/cloudinary.js";
import ENV from "../utils/env.js";
import { generateToken } from "../utils/generateToken.js";
import sendEmail, { helloTemplate } from "../utils/SendEmail.js";
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";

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

const login = async (req, res, next) => {
  try {
    const loggedUser = await User.findOne({ email: req.body.email });

    if (!loggedUser) {
      return res.status(401).json({ errors: [{ msg: "Invalid credentials" }] });
    }
    const checkPassword = await bcrypt.compare(req.body.password, loggedUser.password);
    if (!checkPassword) {
      return res.status(401).json({ errors: [{ msg: "Invalid credentials" }] });
    }

    const token = generateToken(loggedUser._id, res);

    res.status(200).json({
      message: "Logged in Successfully",
      data: {
        _id: loggedUser._id,
        fullName: loggedUser.fullName,
        email: loggedUser.email,
        profilePic: loggedUser.profilePic
      },
      token
    })
  } catch (error) {
    console.error("Error in login service:", error);
    return res.status(500).json({
      errors: [{ msg: "An error occurred while logging in." }],
    });
  }
};

const logout = (req, res, next) => {
  res.cookie("jwt", "", {
    maxAge: 0,
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
  });

  return res.status(200).json({ message: "Logged out successfully" });
};

const protectedRoute = async (req, res, next) => {
  const token = req.cookies?.jwt;

  if (!token) {
    return res.status(401).json({ errors: [{ msg: "Authentication required. Please log in." }] });
  }

  try {
    const decoded = jwt.verify(token, ENV.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({ errors: [{ msg: "The account for this token no longer exists. Please log in again." }] });
    }

    req.user = user;
    return next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ errors: [{ msg: "Your session has expired. Please log in again." }] });
    }

    if (error.name === "JsonWebTokenError" || error.name === "NotBeforeError") {
      return res.status(401).json({ errors: [{ msg: "Invalid authentication token. Please log in again." }] });
    }

    console.error("Error in protected route:", error);
    return res.status(500).json({ errors: [{ msg: "An error occurred while checking authentication." }] });
  }
};
const updateProfile = async (req, res, next) => {
  try {
    console.log(req.body);
    const { profilePic } = req.body;
    if (!profilePic) {
      return res.status(400).json({
        errors: [{ msg: "Profile picture is required." }],
      });
    }
    const uploadResponse = await cloudinary.uploader.upload(profilePic);
    const userId = req.user._id;

    const updatedUser = await User.findByIdAndUpdate(userId, {
      profilePic: uploadResponse.secure_url
    }, { new: true })

    return res.status(200).json({
      message: "Profile updated successfully.",
      data: updatedUser,
    });
  } catch (error) {
    console.log('Error in update Profile: ', error);
    return res.status(500).json({
      errors: [{ msg: "An error occurred while updating the profile." }],
    });
  }
}

export { signup, login, logout, protectedRoute, updateProfile };