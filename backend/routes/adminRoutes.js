const express = require("express");
const { body } = require("express-validator");
const { protect, authorize } = require("../middleware/auth");
const upload = require("../middleware/upload");
const {
  createUser,
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  createTeam,
  getTeams,
  getTeam,
  updateTeam,
  deleteTeam,
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  getAnalytics,
} = require("../controllers/adminController");

const router = express.Router();

router.use(protect, authorize("admin"));

// Users
router
  .route("/users")
  .get(getUsers)
  .post(
    [
      body("name").notEmpty().withMessage("Name is required"),
      body("email").isEmail().withMessage("Valid email is required"),
      body("password")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters"),
      body("role")
        .isIn(["manager", "employee"])
        .withMessage("Role must be manager or employee"),
    ],
    createUser,
  );

router.route("/users/:id").get(getUser).put(updateUser).delete(deleteUser);

// Teams
router
  .route("/teams")
  .get(getTeams)
  .post(
    [body("name").notEmpty().withMessage("Team name is required")],
    createTeam,
  );

router.route("/teams/:id").get(getTeam).put(updateTeam).delete(deleteTeam);

// Tasks
router
  .route("/tasks")
  .get(getTasks)
  .post(
    upload.single("requirementFile"),
    [body("title").notEmpty().withMessage("Task title is required")],
    createTask,
  );

router
  .route("/tasks/:id")
  .put(upload.single("requirementFile"), updateTask)
  .delete(deleteTask);

// Analytics
router.get("/analytics", getAnalytics);

module.exports = router;
