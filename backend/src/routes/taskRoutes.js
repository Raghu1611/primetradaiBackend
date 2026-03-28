const express = require('express');
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');

const router = express.Router();

const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect); // Protect all routes below

router
  .route('/')
  .get(getTasks)
  .post(authorize('user', 'admin'), createTask); // Both can create for now, but admin can see all

router
  .route('/:id')
  .get(getTask)
  .put(updateTask)
  .delete(deleteTask);

module.exports = router;
