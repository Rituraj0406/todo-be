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

        // Initialize counts (important for UI consistency)
        const counts = {
            all: todos.length,
            categories: {
                work: 0,
                learning: 0,
                personal: 0
            },
            priorities: {
                high: 0,
                medium: 0,
                low: 0
            }
        };
        // Loop once (fast + simple)
        todos.forEach(todo => {
            const category = todo.category.toLowerCase();
            const priority = todo.priority.toLowerCase();

            // category count
            if (counts.categories[category] !== undefined) {
                counts.categories[category]++;
            }

            // priority count
            if (counts.priorities[priority] !== undefined) {
                counts.priorities[priority]++;
            }
        });
        // category counts
        // const categoryStats = await Todo.aggregate([
        //     {$match: {user: new mongoose.Types.ObjectId(userId)}},
        //     {$group: {_id: "category", count: {$sum: 1}}}
        // ]);
        // // priority counts
        // const priorityStats = await Todo.aggregate([
        //     {$match: {user: new mongoose.Types.ObjectId(userId)}},
        //     {$group: {_id: "priority", count: {$sum: 1}}}
        // ])
        // // convert array -> object (easy for frontend)
        // const categories = {};
        // categoryStats.forEach(stat => {
        //     categories[stat._id] = stat.count;
        // })
        // const priorities = {};
        // priorityStats.forEach(stat => {
        //     priorities[stat._id] = stat.count;
        // })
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

        const updateData = { ...req.body };
        delete updateData._id; // Prevent updating immutable _id field

        Object.assign(todo, updateData);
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