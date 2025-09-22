const express = require("express");
const router = express.Router();
const auth = require("../middlewares/authMiddleware");
const {
  sendMessage,
  getConversations,
  getMessagesWithUser,
  markAsRead,
} = require("../controllers/messageController");
const { validateSendMessage } = require("../validators/messageValidation");

router.post("/", auth, validateSendMessage, sendMessage);
router.get("/conversations", auth, getConversations);
router.get("/:userId", auth, getMessagesWithUser);
router.put("/:id/read", auth, markAsRead);

module.exports = router;
