# Todo Full-Stack Application - Backend

A full-stack Todo application built with Node.js, Express, MongoDB, and JWT authentication. Supports user registration, login, and Google OAuth integration.

## Features

- User authentication (local and Google OAuth)
- JWT-based authorization
- CRUD operations for Todos
- Secure API endpoints with middleware protection
- MongoDB database integration
- CORS enabled for frontend communication

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **OAuth**: Google OAuth 2.0
- **Security**: bcryptjs for password hashing
- **Email**: Nodemailer (for future features)
- **Other**: Axios for HTTP requests, CORS for cross-origin support

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login with email/password
- `POST /api/auth/google` - Login with Google OAuth

### Todos (Protected Routes)
- `GET /api/todos` - Get all todos for authenticated user
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/todo-app
JWT_SECRET=your-super-secret-jwt-key-here
```

### Environment Variables Description

- `PORT`: The port number on which the server will run (default: 3000)
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT token signing (use a strong, random string)

## Installation

1. Clone the repository
2. Navigate to the backend directory
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a `.env` file with the required environment variables
5. Start the development server:
   ```bash
   npm run dev
   ```
6. For production:
   ```bash
   npm start
   ```

## Project Structure

```
todo-backend/
├── src/
│   ├── app.js                 # Express app setup
│   ├── config/
│   │   └── db.js             # Database connection
│   ├── controller/
│   │   ├── auth.controller.js # Authentication logic
│   │   └── todo.controller.js # Todo CRUD operations
│   ├── middleware/
│   │   └── auth.middleware.js # JWT authentication middleware
│   ├── models/
│   │   ├── User.js           # User model
│   │   └── Todo.js           # Todo model
│   ├── routes/
│   │   ├── auth.routes.js    # Auth routes
│   │   └── todo.routes.js    # Todo routes
│   └── utils/                # Utility functions
├── index.js                  # Server entry point
├── package.json
├── .env                      # Environment variables (create this)
└── README.md
```

## Usage

1. Register a new user or login with existing credentials
2. Use the JWT token in the Authorization header for protected routes:
   ```
   Authorization: Bearer <your-jwt-token>
   ```
3. Create, read, update, and delete todos

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.