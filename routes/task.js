const express = require('express');
const router = express.Router();
const tasksController = require('../controllers/taskController')

router.get('/', tasksController.getTasks);
router.post('/', tasksController.createTask);
router.delete('/', tasksController.deleteTask);
router.put('/', tasksController.updateTask);
module.exports = router;