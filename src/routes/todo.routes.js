import express from 'express';
import {protect} from '../middleware/auth.middleware.js';
import { addTodo, getTodos, updateTodo, deleteTodo } from '../controller/todo.controller.js';
import { validateTodo, todoSchemas } from '../utils/validation.js';

const router = express.Router();

router.use(protect);

router.route("/")
    .post(validateTodo(todoSchemas.create), addTodo)
    .get(getTodos);

router.route("/:id")
    .put(validateTodo(todoSchemas.update), updateTodo)
    .delete(deleteTodo);

export default router;