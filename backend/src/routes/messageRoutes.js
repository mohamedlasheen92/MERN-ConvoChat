import express from "express";
import { arcjetProtection } from "../middlewares/arcjetMiddleware.js";
import { protectedRoute } from "../services/userServices.js";
import { getAllContacts, getOurMessages, sendMessage, getChats } from "../services/messageServices.js";
import { getOurMessagesValidator, sendMessageValidator } from "../utils/messageValidator.js";
import { arcjetProtectionMiddleware } from "../middlewares/devMode.js";

const router = express.Router();

router.use(arcjetProtectionMiddleware, protectedRoute)
router.get('/contacts', getAllContacts)
router.get('/chats', getChats)
router.get('/:receiverId', getOurMessagesValidator, getOurMessages)
router.post('/send/:receiverId', sendMessageValidator, sendMessage)


export default router;