const Task = require("../models/Task");
const Discussion = require("../models/Discussion");
const User = require("../models/User");

// GET /api/employee/tasks
exports.getMyTasks = async (req, res, next) => {
  try {
    const filter = { assignedTo: req.user._id };
    if (req.query.status) filter.status = req.query.status;

    const tasks = await Task.find(filter)
      .populate("team", "name")
      .populate("createdBy", "name")
      .sort("-createdAt");

    res.json({ success: true, tasks });
  } catch (err) {
    next(err);
  }
};

// GET /api/employee/tasks/:id
exports.getTaskDetail = async (req, res, next) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      assignedTo: req.user._id,
    })
      .populate("team", "name")
      .populate("createdBy", "name")
      .populate("assignedTo", "name email");

    if (!task)
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });

    const discussions = await Discussion.find({ task: req.params.id })
      .populate("user", "name role")
      .sort("createdAt");

    res.json({ success: true, task, discussions });
  } catch (err) {
    next(err);
  }
};

// PUT /api/employee/tasks/:id/status
exports.updateTaskStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ["Not Started", "In Progress", "Completed"];
    if (!validStatuses.includes(status)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid status" });
    }

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, assignedTo: req.user._id },
      { status },
      { new: true },
    )
      .populate("assignedTo", "name email")
      .populate("team", "name");

    if (!task)
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });
    res.json({ success: true, task });
  } catch (err) {
    next(err);
  }
};

// PUT /api/employee/tasks/:id/result
exports.updateCustomerResult = async (req, res, next) => {
  try {
    const { customerResult } = req.body;
    const validResults = [
      "Interested",
      "Not Interested",
      "Call Later",
      "No Response",
    ];
    if (!validResults.includes(customerResult)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid result" });
    }

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, assignedTo: req.user._id },
      { customerResult },
      { new: true },
    )
      .populate("assignedTo", "name email")
      .populate("team", "name");

    if (!task)
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });
    res.json({ success: true, task });
  } catch (err) {
    next(err);
  }
};

// POST /api/employee/tasks/:id/discussions
exports.addDiscussion = async (req, res, next) => {
  try {
    const { message } = req.body;
    if (!message || !message.trim()) {
      return res
        .status(400)
        .json({ success: false, message: "Message is required" });
    }

    const task = await Task.findOne({
      _id: req.params.id,
      assignedTo: req.user._id,
    });
    if (!task)
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });

    const discussion = await Discussion.create({
      task: req.params.id,
      user: req.user._id,
      message: message.trim(),
    });

    const populated = await Discussion.findById(discussion._id).populate(
      "user",
      "name role",
    );
    res.status(201).json({ success: true, discussion: populated });
  } catch (err) {
    next(err);
  }
};

// GET /api/employee/profile
exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate("team", "name");
    const totalTasks = await Task.countDocuments({ assignedTo: req.user._id });
    const completedTasks = await Task.countDocuments({
      assignedTo: req.user._id,
      status: "Completed",
    });
    const pendingTasks = await Task.countDocuments({
      assignedTo: req.user._id,
      status: "In Progress",
    });
    const notStartedTasks = await Task.countDocuments({
      assignedTo: req.user._id,
      status: "Not Started",
    });
    const performance =
      totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    const tasks = await Task.find({ assignedTo: req.user._id })
      .select("title status priority deadline customerResult")
      .sort("-createdAt")
      .limit(20);

    res.json({
      success: true,
      profile: {
        ...user.toObject(),
        stats: {
          totalTasks,
          completedTasks,
          pendingTasks,
          notStartedTasks,
          performance,
        },
        recentTasks: tasks,
      },
    });
  } catch (err) {
    next(err);
  }
};
