import express, { Router } from "express";
import { signup, login, logout } from "../controllers/auth.controller.js";

const authRouter: Router = express.Router();

// Auth Routes
authRouter.post("/signup", signup);
authRouter.post("/login", login);
authRouter.post("/logout", logout);

export default authRouter;
