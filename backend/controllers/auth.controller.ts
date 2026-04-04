import { Request, Response } from "express";
import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import jwt from "jsonwebtoken"; // adjust path if needed

export const signup = async (req: Request, res: Response) => {
  console.log("i am in signup controller");
  try {
    // 1. Get data from body
    const { name, email, password } = req.body;

    // 2. Validate input
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // 3. Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    // 4. Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // 5. Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // 6. Send response (exclude password)
    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Signup Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const login = async (req: Request, res: Response) => {
  console.log("i am in login controller");
  try {
    // 1. Get data
    const { email, password } = req.body;

    // 2. Validate
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // 3. Find user (include password manually)
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // 4. Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // 5. Generate JWT
    const tokenOption = { id: user._id, email: user.email };
    const token = jwt.sign(tokenOption, process.env.JWT_SECRET as string, {
      expiresIn: "7d",
    });

    // 6. Send cookie
    const cookiesOptions = {
      httpOnly: true, // prevent XSS
      secure: false, // only https in prod
      sameSite: "lax" as const, // CSRF protection
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    };

    // 7. Response
    return res
      .cookie("token", token, cookiesOptions)
      .status(200)
      .json({
        success: true,
        message: "Login successful",
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
        },
        token, // optional (can remove if only using cookie)
      });
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
export const logout = async (req: Request, res: Response) => {
  console.log("i am in logout controller");

  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      path: "/", // 🔥 VERY IMPORTANT
    });

    return res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  } catch (error) {
    console.error("Logout Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
