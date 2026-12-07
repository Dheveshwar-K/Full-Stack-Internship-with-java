import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import userRouter from "./route/userRouter.js";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

// CORS Configuration
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

// Read JSON data from request body
app.use(express.json());

// Read cookies
app.use(cookieParser());

// Adding Security to the App
app.use(helmet());

app.use("/api/users", userRouter);

// Simple API route
app.get("/api/user", (req, res) => {
    res.json({
        "message": "User API Routes"
    });
});

app.get("/api/test", (req, res, next) => {
    next(new Error("demo error"));
});

app.use(errorHandler);

export default app; 
