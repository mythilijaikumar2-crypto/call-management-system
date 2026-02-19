const express = require("express");
const { protect, authorize } = require("../middleware/auth");
const {
  getDashboard,
  getTeamTasks,
  getTeamEmployees,
  getMonthlyTrend,
} = require("../controllers/managerController");

const router = express.Router();

router.use(protect, authorize("manager"));

router.get("/dashboard", getDashboard);
router.get("/tasks", getTeamTasks);
router.get("/employees", getTeamEmployees);
router.get("/monthly-trend", getMonthlyTrend);

module.exports = router;
