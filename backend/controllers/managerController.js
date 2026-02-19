const Task = require("../models/Task");
const Team = require("../models/Team");
const User = require("../models/User");

// GET /api/manager/dashboard
exports.getDashboard = async (req, res, next) => {
  try {
    const team = await Team.findOne({ manager: req.user._id }).populate(
      "members",
      "name email phone",
    );
    if (!team) {
      return res
        .status(404)
        .json({ success: false, message: "No team assigned to you" });
    }

    const memberIds = team.members.map((m) => m._id);

    const totalTasks = await Task.countDocuments({
      assignedTo: { $in: memberIds },
    });
    const completedTasks = await Task.countDocuments({
      assignedTo: { $in: memberIds },
      status: "Completed",
    });
    const pendingTasks = await Task.countDocuments({
      assignedTo: { $in: memberIds },
      status: "In Progress",
    });
    const notStartedTasks = await Task.countDocuments({
      assignedTo: { $in: memberIds },
      status: "Not Started",
    });

    // Employee performance
    const employeePerformance = [];
    for (const member of team.members) {
      const empTotal = await Task.countDocuments({ assignedTo: member._id });
      const empCompleted = await Task.countDocuments({
        assignedTo: member._id,
        status: "Completed",
      });
      employeePerformance.push({
        id: member._id,
        name: member.name,
        email: member.email,
        total: empTotal,
        completed: empCompleted,
        pending: empTotal - empCompleted,
        performance:
          empTotal > 0 ? Math.round((empCompleted / empTotal) * 100) : 0,
      });
    }

    res.json({
      success: true,
      team: { _id: team._id, name: team.name, description: team.description },
      members: team.members,
      stats: { totalTasks, completedTasks, pendingTasks, notStartedTasks },
      employeePerformance,
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/manager/tasks
exports.getTeamTasks = async (req, res, next) => {
  try {
    const team = await Team.findOne({ manager: req.user._id });
    if (!team) {
      return res
        .status(404)
        .json({ success: false, message: "No team assigned" });
    }

    const memberIds = team.members.map((m) => m._id);
    const filter = { assignedTo: { $in: memberIds } };
    if (req.query.status) filter.status = req.query.status;

    const tasks = await Task.find(filter)
      .populate("assignedTo", "name email")
      .populate("team", "name")
      .sort("-createdAt");

    res.json({ success: true, tasks });
  } catch (err) {
    next(err);
  }
};

// GET /api/manager/employees
exports.getTeamEmployees = async (req, res, next) => {
  try {
    const team = await Team.findOne({ manager: req.user._id }).populate(
      "members",
      "name email phone",
    );
    if (!team) {
      return res
        .status(404)
        .json({ success: false, message: "No team assigned" });
    }
    res.json({ success: true, employees: team.members });
  } catch (err) {
    next(err);
  }
};

// GET /api/manager/monthly-trend
exports.getMonthlyTrend = async (req, res, next) => {
  try {
    const team = await Team.findOne({ manager: req.user._id });
    if (!team) {
      return res
        .status(404)
        .json({ success: false, message: "No team assigned" });
    }
    const memberIds = team.members.map((m) => m._id);

    const monthlyTrend = [];
    for (let i = 5; i >= 0; i--) {
      const start = new Date();
      start.setMonth(start.getMonth() - i, 1);
      start.setHours(0, 0, 0, 0);
      const end = new Date(start);
      end.setMonth(end.getMonth() + 1);
      const created = await Task.countDocuments({
        assignedTo: { $in: memberIds },
        createdAt: { $gte: start, $lt: end },
      });
      const completed = await Task.countDocuments({
        assignedTo: { $in: memberIds },
        status: "Completed",
        updatedAt: { $gte: start, $lt: end },
      });
      monthlyTrend.push({
        month: start.toLocaleString("default", {
          month: "short",
          year: "numeric",
        }),
        created,
        completed,
      });
    }
    res.json({ success: true, monthlyTrend });
  } catch (err) {
    next(err);
  }
};
