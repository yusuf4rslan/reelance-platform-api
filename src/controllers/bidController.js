const Bid = require("../models/Bid");
const Project = require("../models/Project");
const User = require("../models/User");

const createBid = async (req, res) => {
  try {
    const { projectId, amount, message, deliveryTime } = req.body;

    const user = await User.findById(req.userId);
    if (user.role !== "freelancer") {
      return res
        .status(403)
        .json({ message: "Only freelancers can create bids" });
    }

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    if (project.status !== "open") {
      return res.status(400).json({ message: "Project is not open for bids" });
    }

    const existingBid = await Bid.findOne({
      project: projectId,
      freelancer: req.userId,
    });

    if (existingBid) {
      return res
        .status(400)
        .json({ message: "You have already bid on this project" });
    }

    const bid = new Bid({
      project: projectId,
      freelancer: req.userId,
      amount,
      message,
      deliveryTime,
    });

    await bid.save();

    const populatedBid = await Bid.findById(bid._id)
      .populate("freelancer", "name")
      .populate("project", "title");

    res.status(201).json(populatedBid);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating bid", error: error.message });
  }
};

const getMyBids = async (req, res) => {
  try {
    const bids = await Bid.find({ freelancer: req.userId })
      .populate("project", "title status budget")
      .sort({ createdAt: -1 });

    res.json(bids);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching bids", error: error.message });
  }
};

const updateBid = async (req, res) => {
  try {
    const { amount, message, deliveryTime } = req.body;

    const bid = await Bid.findById(req.params.id);

    if (!bid) {
      return res.status(404).json({ message: "Bid not found" });
    }

    if (bid.freelancer.toString() !== req.userId) {
      return res.status(403).json({ message: "Only bid owner can update" });
    }

    if (bid.status !== "pending") {
      return res
        .status(400)
        .json({ message: "Cannot update accepted/rejected bid" });
    }

    const updatedBid = await Bid.findByIdAndUpdate(
      req.params.id,
      { amount, message, deliveryTime },
      { new: true, runValidators: true }
    ).populate("project", "title");

    res.json(updatedBid);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating bid", error: error.message });
  }
};

const deleteBid = async (req, res) => {
  try {
    const bid = await Bid.findById(req.params.id);

    if (!bid) {
      return res.status(404).json({ message: "Bid not found" });
    }

    if (bid.freelancer.toString() !== req.userId) {
      return res.status(403).json({ message: "Only bid owner can delete" });
    }

    if (bid.status !== "pending") {
      return res
        .status(400)
        .json({ message: "Cannot delete accepted/rejected bid" });
    }

    await Bid.findByIdAndDelete(req.params.id);
    res.json({ message: "Bid deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting bid", error: error.message });
  }
};

const acceptBid = async (req, res) => {
  try {
    const bid = await Bid.findById(req.params.id);

    if (!bid) {
      return res.status(404).json({ message: "Bid not found" });
    }

    // Proje sahibi mi kontrol et
    const project = await Project.findById(bid.project);
    if (project.employer.toString() !== req.userId) {
      return res
        .status(403)
        .json({ message: "Only project owner can accept bids" });
    }

    // Proje açık mı kontrol et
    if (project.status !== "open") {
      return res.status(400).json({ message: "Project is not open" });
    }

    // Teklifi kabul et
    bid.status = "accepted";
    await bid.save();

    // Projeyi güncelle
    project.status = "in-progress";
    project.assignedFreelancer = bid.freelancer;
    await project.save();

    res.json({ message: "Bid accepted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error accepting bid", error: error.message });
  }
};

const rejectBid = async (req, res) => {
  try {
    const bid = await Bid.findById(req.params.id);

    if (!bid) {
      return res.status(404).json({ message: "Bid not found" });
    }

    // Proje sahibi mi kontrol et
    const project = await Project.findById(bid.project);
    if (project.employer.toString() !== req.userId) {
      return res
        .status(403)
        .json({ message: "Only project owner can reject bids" });
    }

    bid.status = "rejected";
    await bid.save();

    res.json({ message: "Bid rejected successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error rejecting bid", error: error.message });
  }
};

module.exports = {
  createBid,
  getMyBids,
  updateBid,
  deleteBid,
  acceptBid,
  rejectBid,
};
