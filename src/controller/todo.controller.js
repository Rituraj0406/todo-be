import Todo from "../models/Todo.js";
import mongoose from "mongoose";

export const addTodo = async (req, res) => {
    try {
        const todo = await Todo.create({
            ...req.body,
            user: req.user._id
        });

        res.status(201).json({
            success: true,
            todo
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const getTodos = async(req, res) => {
    try {
        const userId = req.user._id;
        // get all todos for the authenticated user
        const todos = await Todo.find({user: userId});

        // Use MongoDB aggregation for scalable counting
        const [categoryStats, priorityStats] = await Promise.all([
            Todo.aggregate([
                {$match: {user: new mongoose.Types.ObjectId(userId)}},
                {$group: {_id: "$category", count: {$sum: 1}}}
            ]),
            Todo.aggregate([
                {$match: {user: new mongoose.Types.ObjectId(userId)}},
                {$group: {_id: "$priority", count: {$sum: 1}}}
            ])
        ]);

        // Convert aggregation results to objects
        const categories = {};
        categoryStats.forEach(stat => {
            categories[stat._id.toLowerCase()] = stat.count;
        });

        const priorities = {};
        priorityStats.forEach(stat => {
            priorities[stat._id.toLowerCase()] = stat.count;
        });

        const counts = {
            all: todos.length,
            categories: {
                work: categories.work || 0,
                learning: categories.learning || 0,
                personal: categories.personal || 0
            },
            priorities: {
                high: priorities.high || 0,
                medium: priorities.medium || 0,
                low: priorities.low || 0
            }
        };

        res.json({success: true, data: todos, counts});
    } catch (error) {
        res.status(500).json({success: false, message: error.message});
    }
}

export const updateTodo = async(req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);

        if(!todo || todo.user.toString() !== req.user._id.toString()) {
            return res.status(404).json({message: 'Todo not found'});
        }

        // Explicitly destructure only allowed fields to prevent data mutation
        const { task, completed, category, priority } = req.body;

        if (task !== undefined) todo.task = task;
        if (completed !== undefined) todo.completed = completed;
        if (category !== undefined) todo.category = category;
        if (priority !== undefined) todo.priority = priority;

        await todo.save();

        res.json({success: true, data: todo});
    } catch (error) {
        res.status(500).json({success: false, message: error.message});
    }
}

export const deleteTodo = async(req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);
        if(!todo || todo.user.toString() !== req.user._id.toString()) {
            return res.status(404).json({message: 'Todo not found'});
        }

        await todo.deleteOne();
        res.json({success: true, id: req.params.id});
    } catch (error) {
        res.status(500).json({success: false, message: error.message});
    }
}