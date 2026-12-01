# Experiment 13A: Express + Mongoose User Management

## Objective

To understand the fundamentals of **MongoDB, Mongoose, and Express.js** by developing a simple user management system that supports:

- User registration
- User login
- Storing users in MongoDB
- Retrieving users from MongoDB
- Mongoose schemas and models
- Express routes
- Form data handling
- Basic error handling

---

## Overview

This experiment implements a beginner-friendly **User Management System** using:

**Express.js + Mongoose + MongoDB**

The application allows users to:

1. Register a new account
2. Store account information in MongoDB
3. Login using username and password
4. Display all registered users
5. Handle duplicate usernames and email addresses

The Express server runs on:

```text
http://localhost:3000
```

---

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- HTML
- CSS

---

# 1. Express Server

Express is used to create the web server.

```javascript
const express = require('express');
const mongoose = require('mongoose');

const app = express();
```

The server listens on port `3000`.

```javascript
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
```

---

# 2. Middleware

Express middleware is used to process JSON and HTML form data.

```javascript
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
```

### `express.json()`

Parses incoming JSON request bodies.

### `express.urlencoded()`

Parses data submitted through HTML forms.

---

# 3. MongoDB Connection

The application connects to a local MongoDB database using Mongoose.

```javascript
const DB_URL = 'mongodb://localhost:27017/userdb';
```

The connection is established using:

```javascript
mongoose.connect(DB_URL)
  .then(() => console.log('Connected to MongoDB successfully'))
  .catch(err => console.error('MongoDB connection error:', err));
```

The database used in this experiment is:

```text
userdb
```

The provided code also shows MongoDB Atlas as an alternative connection option.

---

# 4. Mongoose Schema

A Mongoose schema defines the structure of documents stored in MongoDB.

```javascript
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});
```

Each user contains:

| Field | Type | Description |
|---|---|---|
| `username` | String | Username of the user |
| `email` | String | Email address |
| `password` | String | Password |
| `createdAt` | Date | Account creation date |

The username and email fields are marked as unique.

---

# 5. Mongoose Model

A Mongoose model provides an interface for interacting with the MongoDB collection.

```javascript
const User = mongoose.model('User', userSchema);
```

The `User` model is then used to:

- Create users
- Save users
- Find individual users
- Retrieve all users

---

# 6. Home Page

The root route displays the main User Management interface.

```text
GET /
```

The page contains three main sections:

### Register New User

Collects:

- Username
- Email
- Password

### Login

Collects:

- Username
- Password

### View All Users

Provides a button for displaying all registered users.

---

# 7. User Registration

The signup route is:

```text
POST /signup
```

Form data is obtained from:

```javascript
const { username, email, password } = req.body;
```

A new user is created using:

```javascript
const newUser = new User({
    username: username,
    email: email,
    password: password
});
```

The user is stored in MongoDB using:

```javascript
await newUser.save();
```

If successful, the application displays a registration success message.

---

# 8. Duplicate User Handling

The application checks for MongoDB duplicate-key errors.

```javascript
if (error.code === 11000)
```

If the username or email already exists, the application displays:

```text
Error: Username or email already exists
```

This demonstrates basic database error handling.

---

# 9. User Login

The login endpoint is:

```text
POST /login
```

The application first retrieves the username and password:

```javascript
const { username, password } = req.body;
```

It then searches MongoDB using:

```javascript
const user = await User.findOne({
    username: username
});
```

---

## User Not Found

If no matching user exists:

```javascript
if (!user)
```

the application displays:

```text
User not found
```

---

## Password Verification

The provided implementation compares the submitted password with the stored password:

```javascript
if (user.password !== password)
```

If they do not match, the application displays:

```text
Incorrect password
```

If they match, login is successful.

> This experiment uses direct password comparison for demonstrating Express and Mongoose fundamentals.

---

# 10. Displaying All Users

The endpoint:

```text
GET /users
```

retrieves all users using:

```javascript
const allUsers = await User.find();
```

If no users exist, the application displays:

```text
No users registered yet
```

Otherwise, it generates a list containing each user's:

- Username
- Email
- Account creation date

---

# Application Flow

```text
                 ┌──────────────────────┐
                 │       Browser        │
                 └──────────┬───────────┘
                            │
                     HTTP Request
                            │
                            ▼
                 ┌──────────────────────┐
                 │      Express.js      │
                 │       Server         │
                 └──────────┬───────────┘
                            │
                       Mongoose
                            │
                            ▼
                 ┌──────────────────────┐
                 │       MongoDB        │
                 │       userdb         │
                 └──────────┬───────────┘
                            │
                       User Data
                            │
                            ▼
                 ┌──────────────────────┐
                 │      Express.js      │
                 └──────────┬───────────┘
                            │
                       Response
                            ▼
                 ┌──────────────────────┐
                 │       Browser        │
                 └──────────────────────┘
```

---

# Available Routes

| Method | Route | Purpose |
|---|---|---|
| GET | `/` | Display home page |
| POST | `/signup` | Register a new user |
| POST | `/login` | Login existing user |
| GET | `/users` | Display all registered users |

---

# Important Mongoose Operations

## Create a Document

```javascript
const newUser = new User({
    username,
    email,
    password
});
```

## Save a Document

```javascript
await newUser.save();
```

## Find One Document

```javascript
await User.findOne({ username: username });
```

## Find All Documents

```javascript
await User.find();
```

---

# Async/Await

Database operations are asynchronous.

For example:

```javascript
const user = await User.findOne({
    username: username
});
```

The route handlers therefore use:

```javascript
async (req, res) => {
```

and database operations are placed inside `try...catch` blocks for error handling.

---

## Project Structure

Based on the provided implementation, the main application file is `server.js`, with Node package files used for dependency management.

```text
LABexp13a/
│
└── mongoose-demo/
    ├── server.js
    ├── package.json
    ├── package-lock.json
    └── README.md
```

---

# How to Run

## 1. Start MongoDB

The provided application uses:

```text
mongodb://localhost:27017/userdb
```

Therefore, the local MongoDB service must be running.

## 2. Open the Project

Open the project folder in Visual Studio Code.

## 3. Install Dependencies

Run:

```bash
npm install
```

## 4. Start the Server

Run:

```bash
node server.js
```

## 5. Open the Application

Open:

```text
http://localhost:3000
```

---

# Testing

### Register a User

Enter:

- Username
- Email
- Password

and click **Sign Up**.

The new user is stored in MongoDB.

### Login

Enter the registered:

- Username
- Password

and click **Login**.

### View Users

Click:

**Show All Registered Users**

to retrieve and display all users stored in MongoDB.

---

# Key Concepts Demonstrated

- Node.js
- Express.js
- MongoDB
- Mongoose
- MongoDB Connection
- Mongoose Schema
- Mongoose Model
- Documents
- Collections
- `save()`
- `findOne()`
- `find()`
- Express Middleware
- GET Requests
- POST Requests
- HTML Forms
- Request Body
- Async/Await
- Try/Catch
- Database Error Handling
- Unique Fields

---

## Result

Successfully developed a simple **User Management System using Express.js, Mongoose, and MongoDB**.

The application demonstrates how to connect an Express server to MongoDB, define a Mongoose schema and model, register users, retrieve stored users, validate login information, and handle basic database errors.

---

**Kshitij Kumar**  
**SAP ID: 590011593**