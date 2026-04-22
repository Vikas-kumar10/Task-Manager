const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const isAdmin = require("../middleware/roleMiddleware");

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask
} = require("../controllers/taskController");

router.post("/create", auth, createTask);
router.get("/get", auth, getTasks);
router.put("get/:id", auth, updateTask);
router.delete("get/:id", auth, isAdmin, deleteTask); // admin only

module.exports = router;