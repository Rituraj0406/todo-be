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
            // message: "Todo created successfully",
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
        const todos = await Todo.find({user: req.user._id});
        res.json({success: true, data: todos});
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