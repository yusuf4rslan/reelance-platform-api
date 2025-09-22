const express = require("express");
const router = express.Router();
const auth = require("../middlewares/authMiddleware");
const { requireRole } = require("../middlewares/authMiddleware");
const {
  getProjects,
  createProject,
  getProjectById,
  updateProject,
  deleteProject,
} = require("../controllers/projectController");
const {
  validateCreateProject,
  validateUpdateProject,
} = require("../validators/projectValidation");
const { getProjectBids } = require("../controllers/projectController");

router.get("/", getProjects);

router.post(
  "/",
  auth,
  requireRole("employer"),
  validateCreateProject,
  createProject
);

router.get("/:id", getProjectById);

router.put("/:id", auth, validateUpdateProject, updateProject);

router.delete("/:id", auth, deleteProject);

router.get("/:id/bids", auth, getProjectBids);

module.exports = router;
