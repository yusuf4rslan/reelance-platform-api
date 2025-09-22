const Message = require("../models/Message");

const sendMessage = async (req, res) => {
  try {
    const { receiver, content, project } = req.body;
    const message = await Message.create({
      sender: req.userId,
      receiver,
      project,
      content,
      isRead: false,
    });
    res.status(201).json(message);
  } catch (e) {
    res
      .status(500)
      .json({ message: "Error sending message", error: e.message });
  }
};

const getConversations = async (req, res) => {
  try {
    const userId = req.userId;
    const messages = await Message.find({
      $or: [{ sender: userId }, { receiver: userId }],
    }).sort({ createdAt: -1 });
    res.json(messages);
  } catch (e) {
    res
      .status(500)
      .json({ message: "Error fetching conversations", error: e.message });
  }
};

const getMessagesWithUser = async (req, res) => {
  try {
    const userId = req.userId;
    const otherId = req.params.userId;
    const messages = await Message.find({
      $or: [
        { sender: userId, receiver: otherId },
        { sender: otherId, receiver: userId },
      ],
    }).sort({ createdAt: 1 });
    res.json(messages);
  } catch (e) {
    res
      .status(500)
      .json({ message: "Error fetching messages", error: e.message });
  }
};

const markAsRead = async (req, res) => {
  try {
    const msg = await Message.findById(req.params.id);
    if (!msg) return res.status(404).json({ message: "Message not found" });
    if (msg.receiver.toString() !== req.userId)
      return res
        .status(403)
        .json({ message: "Only receiver can mark as read" });
    msg.isRead = true;
    await msg.save();
    res.json({ message: "Marked as read" });
  } catch (e) {
    res
      .status(500)
      .json({ message: "Error updating message", error: e.message });
  }
};

module.exports = {
  sendMessage,
  getConversations,
  getMessagesWithUser,
  markAsRead,
};
