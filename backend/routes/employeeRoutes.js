const express = require("express");
const { protect, authorize } = require("../middleware/auth");
const {
  getMyTasks,
  getTaskDetail,
  updateTaskStatus,
  updateCustomerResult,
  addDiscussion,
  getProfile,
} = require("../controllers/employeeController");

const router = express.Router();

router.use(protect, authorize("employee"));

router.get("/tasks", getMyTasks);
router.get("/tasks/:id", getTaskDetail);
router.put("/tasks/:id/status", updateTaskStatus);
router.put("/tasks/:id/result", updateCustomerResult);
router.post("/tasks/:id/discussions", addDiscussion);
router.get("/profile", getProfile);

module.exports = router;
