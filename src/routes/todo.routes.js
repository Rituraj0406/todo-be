import express from 'express';
import {protect} from '../middleware/auth.middleware.js';
import { addTodo, getTodos, updateTodo, deleteTodo } from '../controller/todo.controller.js';

const router = express.Router();

router.use(protect);

router.route("/").post(addTodo).get(getTodos);
router.route("/:id").put(updateTodo).delete(deleteTodo);

export default router;