const Project = require("../models/Project");
const User = require("../models/User");
const Bid = require("../models/Bid");

const getProjects = async (req, res) => {
  try {
    const { category, status, page = 1, limit = 10 } = req.query;

    let filter = {};
    if (category) filter.category = category;
    if (status) filter.status = status;

    const projects = await Project.find(filter)
      .populate("employer", "name company")
      .populate("assignedFreelancer", "name")
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Project.countDocuments(filter);

    res.json({
      projects,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching projects", error: error.message });
  }
};

const createProject = async (req, res) => {
  try {
    const { title, description, budget, deadline, category, requiredSkills } =
      req.body;

    const user = await User.findById(req.userId);
    if (user.role !== "employer") {
      return res
        .status(403)
        .json({ message: "Only employers can create projects" });
    }

    const project = new Project({
      title,
      description,
      budget,
      deadline,
      category,
      requiredSkills,
      employer: req.userId,
    });

    await project.save();

    const populatedProject = await Project.findById(project._id).populate(
      "employer",
      "name company"
    );

    res.status(201).json(populatedProject);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating project", error: error.message });
  }
};

const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate("employer", "name company")
      .populate("assignedFreelancer", "name");

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.json(project);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching project", error: error.message });
  }
};

const updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    if (project.employer.toString() !== req.userId) {
      return res.status(403).json({ message: "Only project owner can update" });
    }

    const updatedProject = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate("employer", "name company");

    res.json(updatedProject);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating project", error: error.message });
  }
};

const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    if (project.employer.toString() !== req.userId) {
      return res.status(403).json({ message: "Only project owner can delete" });
    }

    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: "Project deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting project", error: error.message });
  }
};

module.exports = {
  getProjects,
  createProject,
  getProjectById,
  updateProject,
  deleteProject,
  getProjectBids: async (req, res) => {
    try {
      const { id } = req.params;
      const project = await Project.findById(id);
      if (!project)
        return res.status(404).json({ message: "Project not found" });
      const bids = await Bid.find({ project: id })
        .populate("freelancer", "name")
        .sort({ createdAt: -1 });
      res.json(bids);
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error fetching project bids", error: error.message });
    }
  },
};
