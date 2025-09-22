const express = require("express");
const router = express.Router();
const auth = require("../middlewares/authMiddleware");
const { requireRole } = require("../middlewares/authMiddleware");
const {
  createBid,
  getMyBids,
  updateBid,
  deleteBid,
  acceptBid,
  rejectBid,
} = require("../controllers/bidController");
const {
  validateCreateBid,
  validateUpdateBid,
} = require("../validators/bidValidation");

router.post("/", auth, requireRole("freelancer"), validateCreateBid, createBid);

router.get("/my-bids", auth, getMyBids);

router.put("/:id", auth, validateUpdateBid, updateBid);

router.delete("/:id", auth, deleteBid);

router.put("/:id/accept", auth, requireRole("employer"), acceptBid);

router.put("/:id/reject", auth, requireRole("employer"), rejectBid);

module.exports = router;
