import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.routes.js"
import studentRoutes from "./routes/student.routes.js"
import courseRoutes from "./routes/course.routes.js"
import errorHandler from "./middlewares/error.middleware.js";


dotenv.config();
connectDB()

const app = express();

app.use(express.json());
app.use("/api/auth", authRoutes)
app.use("/api/students", studentRoutes)
app.use("/api/courses", courseRoutes)
app.use(errorHandler);


const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("Academy API is running...");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
