const User = require("../models/User");
const Team = require("../models/Team");
const Task = require("../models/Task");
const { validationResult } = require("express-validator");

// ======================== USER MANAGEMENT ========================

// POST /api/admin/users
exports.createUser = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ success: false, message: errors.array()[0].msg });
    }

    const { name, email, password, phone, role } = req.body;

    // Check for existing user first (clearer error message)
    const existing = await User.findOne({ email: email.trim().toLowerCase() });
    if (existing) {
      return res
        .status(400)
        .json({
          success: false,
          message: "A user with this email already exists",
        });
    }

    // User.create() triggers pre-save hook which hashes the password
    const user = await User.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      phone: phone?.trim() || "",
      role,
    });

    const populated = await User.findById(user._id).populate("team");
    res.status(201).json({ success: true, user: populated });
  } catch (err) {
    next(err);
  }
};

// GET /api/admin/users
exports.getUsers = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.role) filter.role = req.query.role;
    const users = await User.find(filter).populate("team").sort("-createdAt");
    res.json({ success: true, users });
  } catch (err) {
    next(err);
  }
};

// GET /api/admin/users/:id
exports.getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).populate("team");
    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

// PUT /api/admin/users/:id
exports.updateUser = async (req, res, next) => {
  try {
    const { name, email, phone, role, team, password } = req.body;

    const user = await User.findById(req.params.id).select("+password");
    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User not found" });

    // Update basic fields
    if (name !== undefined) user.name = name.trim();
    if (email !== undefined) user.email = email.trim().toLowerCase();
    if (phone !== undefined) user.phone = phone.trim();
    if (role !== undefined) user.role = role;
    if (team !== undefined) user.team = team || null;

    // If password is provided, set it (pre-save hook will hash it)
    if (password && password.length >= 6) {
      user.password = password;
    }

    // Using save() instead of findByIdAndUpdate ensures pre-save hook runs
    await user.save();

    const populated = await User.findById(user._id).populate("team");
    res.json({ success: true, user: populated });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/admin/users/:id
exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    // Remove from teams
    await Team.updateMany({}, { $pull: { members: user._id } });
    await Team.updateMany({ manager: user._id }, { $set: { manager: null } });
    res.json({ success: true, message: "User deleted" });
  } catch (err) {
    next(err);
  }
};

// ======================== TEAM MANAGEMENT ========================

// POST /api/admin/teams
exports.createTeam = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ success: false, message: errors.array()[0].msg });
    }

    const { name, description, manager, members } = req.body;
    const team = await Team.create({
      name,
      description,
      manager,
      members: members || [],
    });

    // Update users' team reference
    if (manager) {
      await User.findByIdAndUpdate(manager, { team: team._id });
    }
    if (members && members.length > 0) {
      await User.updateMany({ _id: { $in: members } }, { team: team._id });
    }

    const populated = await Team.findById(team._id)
      .populate("manager")
      .populate("members");
    res.status(201).json({ success: true, team: populated });
  } catch (err) {
    next(err);
  }
};

// GET /api/admin/teams
exports.getTeams = async (req, res, next) => {
  try {
    const teams = await Team.find()
      .populate("manager")
      .populate("members")
      .sort("-createdAt");
    res.json({ success: true, teams });
  } catch (err) {
    next(err);
  }
};

// GET /api/admin/teams/:id
exports.getTeam = async (req, res, next) => {
  try {
    const team = await Team.findById(req.params.id)
      .populate("manager")
      .populate("members");
    if (!team)
      return res
        .status(404)
        .json({ success: false, message: "Team not found" });
    res.json({ success: true, team });
  } catch (err) {
    next(err);
  }
};

// PUT /api/admin/teams/:id
exports.updateTeam = async (req, res, next) => {
  try {
    const { name, description, manager, members } = req.body;
    const oldTeam = await Team.findById(req.params.id);
    if (!oldTeam)
      return res
        .status(404)
        .json({ success: false, message: "Team not found" });

    // Clear old members' and manager's team reference
    await User.updateMany({ team: oldTeam._id }, { team: null });

    const updateData = { name, description };
    if (manager !== undefined) updateData.manager = manager || null;
    if (members !== undefined) updateData.members = members;

    const team = await Team.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    })
      .populate("manager")
      .populate("members");

    // Set new members' and manager's team reference
    if (team.manager) {
      await User.findByIdAndUpdate(team.manager._id, { team: team._id });
    }
    if (team.members.length > 0) {
      await User.updateMany(
        { _id: { $in: team.members.map((m) => m._id) } },
        { team: team._id },
      );
    }

    res.json({ success: true, team });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/admin/teams/:id
exports.deleteTeam = async (req, res, next) => {
  try {
    const team = await Team.findByIdAndDelete(req.params.id);
    if (!team)
      return res
        .status(404)
        .json({ success: false, message: "Team not found" });
    await User.updateMany({ team: team._id }, { team: null });
    res.json({ success: true, message: "Team deleted" });
  } catch (err) {
    next(err);
  }
};

// ======================== TASK MANAGEMENT ========================

// POST /api/admin/tasks
exports.createTask = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ success: false, message: errors.array()[0].msg });
    }

    const taskData = { ...req.body, createdBy: req.user._id };
    if (req.body.customer) {
      taskData.customer = JSON.parse(req.body.customer);
    }
    if (req.file) {
      taskData.requirementFile = req.file.filename;
    }
    const task = await Task.create(taskData);
    const populated = await Task.findById(task._id)
      .populate("assignedTo", "name email")
      .populate("team", "name")
      .populate("createdBy", "name");
    res.status(201).json({ success: true, task: populated });
  } catch (err) {
    next(err);
  }
};

// GET /api/admin/tasks
exports.getTasks = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.priority) filter.priority = req.query.priority;
    if (req.query.team) filter.team = req.query.team;
    if (req.query.assignedTo) filter.assignedTo = req.query.assignedTo;

    const tasks = await Task.find(filter)
      .populate("assignedTo", "name email")
      .populate("team", "name")
      .populate("createdBy", "name")
      .sort("-createdAt");
    res.json({ success: true, tasks });
  } catch (err) {
    next(err);
  }
};

// PUT /api/admin/tasks/:id
exports.updateTask = async (req, res, next) => {
  try {
    const updateData = { ...req.body };
    if (req.body.customer && typeof req.body.customer === "string") {
      updateData.customer = JSON.parse(req.body.customer);
    }
    if (req.file) {
      updateData.requirementFile = req.file.filename;
    }
    const task = await Task.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    })
      .populate("assignedTo", "name email")
      .populate("team", "name")
      .populate("createdBy", "name");
    if (!task)
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });
    res.json({ success: true, task });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/admin/tasks/:id
exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task)
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });
    res.json({ success: true, message: "Task deleted" });
  } catch (err) {
    next(err);
  }
};

// ======================== ANALYTICS ========================

// GET /api/admin/analytics
exports.getAnalytics = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalManagers = await User.countDocuments({ role: "manager" });
    const totalEmployees = await User.countDocuments({ role: "employee" });
    const totalTeams = await Team.countDocuments();

    const totalTasks = await Task.countDocuments();
    const completedTasks = await Task.countDocuments({ status: "Completed" });
    const pendingTasks = await Task.countDocuments({ status: "In Progress" });
    const notStartedTasks = await Task.countDocuments({
      status: "Not Started",
    });

    // Team performance
    const teams = await Team.find().populate("members", "name");
    const teamPerformance = [];
    for (const team of teams) {
      const memberIds = team.members.map((m) => m._id);
      const teamTotal = await Task.countDocuments({
        assignedTo: { $in: memberIds },
      });
      const teamCompleted = await Task.countDocuments({
        assignedTo: { $in: memberIds },
        status: "Completed",
      });
      teamPerformance.push({
        name: team.name,
        total: teamTotal,
        completed: teamCompleted,
        performance:
          teamTotal > 0 ? Math.round((teamCompleted / teamTotal) * 100) : 0,
      });
    }

    // Employee performance (top 10)
    const employees = await User.find({ role: "employee" }).select("name");
    const employeePerformance = [];
    for (const emp of employees) {
      const empTotal = await Task.countDocuments({ assignedTo: emp._id });
      const empCompleted = await Task.countDocuments({
        assignedTo: emp._id,
        status: "Completed",
      });
      employeePerformance.push({
        name: emp.name,
        total: empTotal,
        completed: empCompleted,
        performance:
          empTotal > 0 ? Math.round((empCompleted / empTotal) * 100) : 0,
      });
    }
    employeePerformance.sort((a, b) => b.performance - a.performance);

    // Monthly trend (last 6 months)
    const monthlyTrend = [];
    for (let i = 5; i >= 0; i--) {
      const start = new Date();
      start.setMonth(start.getMonth() - i, 1);
      start.setHours(0, 0, 0, 0);
      const end = new Date(start);
      end.setMonth(end.getMonth() + 1);
      const created = await Task.countDocuments({
        createdAt: { $gte: start, $lt: end },
      });
      const completed = await Task.countDocuments({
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

    res.json({
      success: true,
      analytics: {
        totalUsers,
        totalManagers,
        totalEmployees,
        totalTeams,
        totalTasks,
        completedTasks,
        pendingTasks,
        notStartedTasks,
        teamPerformance,
        employeePerformance,
        monthlyTrend,
      },
    });
  } catch (err) {
    next(err);
  }
};
