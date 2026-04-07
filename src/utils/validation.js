import Joi from 'joi';

// Todo validation schemas
export const todoSchemas = {
    create: Joi.object({
        task: Joi.string()
            .min(1)
            .max(500)
            .required()
            .messages({
                'string.empty': 'Task cannot be empty',
                'string.max': 'Task cannot exceed 500 characters',
                'any.required': 'Task is required'
            }),
        completed: Joi.boolean()
            .default(false),
        category: Joi.string()
            .valid('Work', 'Learning', 'Personal')
            .default('Personal')
            .messages({
                'any.only': 'Category must be one of: Work, Learning, Personal'
            }),
        priority: Joi.string()
            .valid('Low', 'Medium', 'High')
            .default('Medium')
            .messages({
                'any.only': 'Priority must be one of: Low, Medium, High'
            })
    }),

    update: Joi.object({
        task: Joi.string()
            .min(1)
            .max(500)
            .messages({
                'string.empty': 'Task cannot be empty',
                'string.max': 'Task cannot exceed 500 characters'
            }),
        completed: Joi.boolean(),
        category: Joi.string()
            .valid('Work', 'Learning', 'Personal')
            .messages({
                'any.only': 'Category must be one of: Work, Learning, Personal'
            }),
        priority: Joi.string()
            .valid('Low', 'Medium', 'High')
            .messages({
                'any.only': 'Priority must be one of: Low, Medium, High'
            })
    }).min(1).messages({
        'object.min': 'At least one field must be provided for update'
    })
};

// Validation middleware
export const validateTodo = (schema) => {
    return (req, res, next) => {
        const { error, value } = schema.validate(req.body, { abortEarly: false });

        if (error) {
            const errors = error.details.map(detail => ({
                field: detail.path.join('.'),
                message: detail.message
            }));

            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors
            });
        }

        req.body = value; // Use validated and sanitized data
        next();
    };
};