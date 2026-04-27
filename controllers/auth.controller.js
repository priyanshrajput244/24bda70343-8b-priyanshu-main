import logger from "../config/logger.js";
import User from "../models/user.model.js";

export const register = async (req, res, next) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      logger.warn("Registration attempt with missing fields");
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      logger.warn(`Registration attempt with existing email: ${email}`);
      return res.status(409).json({ success: false, message: "User already exists" });
    }

    const user = new User({ email, password, name });
    await user.save();

    logger.info(`User registered successfully: ${email}`);
    res.status(201).json({ success: true, message: "User registered successfully" });
  } catch (error) {
    logger.error(`Registration error: ${error.message}`);
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      logger.warn("Login attempt with missing credentials");
      return res.status(400).json({ success: false, message: "Missing email or password" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      logger.warn(`Login attempt with non-existent email: ${email}`);
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    logger.info(`User logged in successfully: ${email}`);
    res.status(200).json({ success: true, message: "Login successful", user: { id: user._id, email: user.email, name: user.name } });
  } catch (error) {
    logger.error(`Login error: ${error.message}`);
    next(error);
  }
};
