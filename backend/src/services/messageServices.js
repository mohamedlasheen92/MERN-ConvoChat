import Message from "../models/Message.js";
import User from "../models/User.js"
import cloudinary from "../utils/cloudinary.js";

/**
 * @desc    Get all contacts except the authenticated user
 * @route   GET /api/messages/contacts
 * @access  Private
 */
const getAllContacts = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const contacts = await User.find({ _id: { $ne: userId } }).select('-password -__v');

    res.status(200).json(contacts);
  } catch (error) {
    console.error("Error in getAllContacts service:", error);
    return res.status(500).json({
      errors: [{ msg: "An error occurred while fetching contacts." }],
    });
  }
}

/**
 * @desc    Get messages exchanged with a specific user
 * @route   GET /api/messages/:receiverId
 * @access  Private
 */
const getOurMessages = async (req, res, next) => {
  try {
    const { receiverId } = req.params;
    const userId = req.user._id;

    const messages = await Message.find({
      $or: [
        { senderId: userId, receiverId },
        { senderId: receiverId, receiverId: userId },
      ],
    })
      .sort({ createdAt: 1 });

    return res.status(200).json(messages);
  } catch (error) {
    console.error("Error in getOurMessages service:", error);
    return res.status(500).json({
      errors: [{ msg: "An error occurred while fetching messages." }],
    });
  }
};

/**
 * @desc    Send a message to a specific user
 * @route   POST /api/messages/send/:receiverId
 * @access  Private
 */
const sendMessage = async (req, res, next) => {
  try {
    const senderId = req.user._id;
    const { receiverId } = req.params;
    const { text, image } = req.body;

    let imageUrl;
    if (image) {
      const uploadResponse = await cloudinary.uploader.upload(image);
      imageUrl = uploadResponse.secure_url;
    }

    const message = await Message.create({
      senderId,
      receiverId,
      text,
      image: imageUrl,
    });

    // Send the message using web socket - socket io

    return res.status(201).json(message);
  } catch (error) {
    console.error("Error in sendMessage service:", error);
    return res.status(500).json({
      errors: [{ msg: "An error occurred while sending the message." }],
    });
  }
};

/**
 * @desc    Get chats and the latest message for each contact
 * @route   GET /api/messages/chats
 * @access  Private
 */
const getChats = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const messages = await Message.find({ $or: [{ receiverId: userId }, { senderId: userId }] })
      .sort({ createdAt: -1 })
      .populate("senderId receiverId", "fullName profilePic")

    const chats = [];
    const uniqueMessagesIds = new Set();
    for (const message of messages) {
      console.log(message.senderId._id, userId);
      const checkSender = message.senderId._id.toString() === userId.toString();
      const otherPerson = checkSender ? message.receiverId : message.senderId;
      const otherPersonId = otherPerson._id.toString();

      if (!uniqueMessagesIds.has(otherPersonId)) {
        uniqueMessagesIds.add(otherPersonId);

        chats.push({
          person: otherPerson,
          lastMessage: message
        })
      }
    }

    res.status(200).json(chats);

  } catch (error) {
    console.error("Error in getChats service:", error);
    return res.status(500).json({
      errors: [{ msg: "An error occurred while fetching chats." }],
    });

  }
}

export {
  getAllContacts,
  getOurMessages,
  sendMessage,
  getChats
}