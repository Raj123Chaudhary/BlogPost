import express, { Request, Response } from "express";
import dotenv from "dotenv";

dotenv.config();
import cors from "cors";

import dbConnect from "./configs/dbConnect.js";

import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.route.js";

const app = express();
const port = process.env.PORT || 3000;

app.use(
  cors({
    origin: ["http://localhost:3000"],
    credentials: true,
  }),
);

//middlewares
app.use(cookieParser());
app.use(express.json());

// Routes

app.use("/api/v1/auth", authRouter);

app.get("/", (req: Request, res: Response) => {
  res.send("Server is Live");
});

// database connection

await dbConnect();

app.listen(port, () => {
  console.log(`Server is running http://localhost:${port}`);
});

// app.set("trust proxy", 1);
