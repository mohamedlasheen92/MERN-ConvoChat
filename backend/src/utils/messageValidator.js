import { body, param } from "express-validator";
import validatorMiddleware from "../middlewares/validatorMiddleware.js";
import User from "../models/User.js";

const getOurMessagesValidator = [
  param("receiverId")
    .notEmpty().withMessage("Receiver ID is required.")
    .isMongoId().withMessage("Receiver ID must be a valid MongoDB ID.")
    .custom(async (receiverId, { req }) => {
      const receiver = await User.findById(receiverId);
      if (!receiver)
        throw new Error("Receiver not found.")

    }),
  validatorMiddleware,
];

const sendMessageValidator = [
  param("receiverId")
    .notEmpty().withMessage("Receiver ID is required.")
    .isMongoId().withMessage("Receiver ID must be a valid MongoDB ID.")
    .custom(async (receiverId, { req }) => {
      const receiver = await User.findById(receiverId);
      if (!receiver)
        throw new Error("Receiver not found.")

      if (receiverId === req.user._id.toString())
        throw new Error("You can't send a message to yourself.");

    }),
  body("text")
    .if((value, { req }) => !req.body.image)
    .notEmpty().withMessage("Message text or image is required."),
  body("text")
    .optional({ checkFalsy: true })
    .isLength({ max: 200 })
    .withMessage("Message text must be 200 characters or fewer."),
  body("image").optional({ checkFalsy: true }),

  validatorMiddleware,
];

export { getOurMessagesValidator, sendMessageValidator };