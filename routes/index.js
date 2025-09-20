var express = require('express');
const TodoController = require('../controllers/TodoController');
const todoController = new TodoController();

var router = express.Router();

router.get('/', todoController.getTodos);
router.get('/create', todoController.showCreateForm);
router.post('/', todoController.createTodo);
router.get('/:id', todoController.getTodo);
router.get('/:id/edit', todoController.showEditForm);
router.post('/:id', todoController.updateTodo); 
router.post('/:id/delete', todoController.deleteTodo);
router.post('/:id/toggle', todoController.toggleComplete); 

module.exports = router;