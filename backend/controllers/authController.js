const jwt = require("jsonwebtoken");
const { validationResult } = require("express-validator");
const User = require("../models/User");

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "7d",
  });
};

// POST /api/auth/login
exports.login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ success: false, message: errors.array()[0].msg });
    }

    const { email, password } = req.body;

    // Trim and lowercase to prevent whitespace / case mismatches
    const cleanEmail = email?.trim().toLowerCase();

    const user = await User.findOne({ email: cleanEmail })
      .select("+password")
      .populate("team");

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "User not found with this email" });
    }

    if (!user.password) {
      return res
        .status(401)
        .json({
          success: false,
          message: "Account has no password set. Contact admin.",
        });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid password" });
    }

    const token = generateToken(user._id);
    const userData = user.toObject();
    delete userData.password;

    res.json({ success: true, token, user: userData });
  } catch (err) {
    next(err);
  }
};

// GET /api/auth/me
exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate("team");
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

// PUT /api/auth/profile
exports.updateProfile = async (req, res, next) => {
  try {
    const { name, phone } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, phone },
      { new: true, runValidators: true },
    ).populate("team");

    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};
