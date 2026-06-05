const express = require("express");

const {
  createTask,
  getTasks,
  updateTaskStatus,
  addComment
} = require("../controllers/taskController");

const {
  protect
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/",
  protect,
  createTask
);

router.get(
  "/",
  protect,
  getTasks
);

router.put(
  "/:id",
  protect,
  updateTaskStatus
);

router.post(
  "/:id/comments",
  protect,
  addComment
);

module.exports = router;