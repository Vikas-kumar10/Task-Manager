require("dotenv").config();
const express = require("express");
const cors = require("cors");
const taskRoutes = require("./src/routes/taskRoutes")
const authRoutes = require("./src/routes/authRoutes")
const connectDb = require("./src/config/db");
const errorHandler = require("./src/utils/errorHandler");

const app = express();
app.use(cors());
app.use(express.json());

connectDb();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

app.use(errorHandler);

const port = process.env.PORT;

app.listen(port, () => {
  console.log(`Server is Runnning at ${port}`);
});
