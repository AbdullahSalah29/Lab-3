# Lab 3 - Simple Express Server

A simple Express server built with Node.js for user registration, login, and todo management using JSON files as storage.

---

## Features

- Register a new user
- Login a user
- Get all todos
- Create a new todo
- Delete a todo by id
- Edit a todo by id
- Request logger middleware
- Global error handler
- Async file operations using `fs/promises`

---

## Project Structure

```bash
lab3-express-server/
│
├── server.js
├── package.json
│
├── data/
│   ├── users.json
│   └── todos.json
│
├── middlewares/
│   ├── loggerMiddleware.js
│   └── errorHandler.js
│
└── routes/
    ├── userRoutes.js
    └── todoRoutes.js
```

---

## Installation

1. Clone or download the project
2. Open terminal inside the project folder
3. Install dependencies

```bash
npm install
```

---

## Run the Project

### Start normally

```bash
npm start
```

### Start with nodemon

```bash
npm run dev
```

Server will run on:

```bash
http://localhost:3000
```

---

## API Endpoints

---

### 1. Register User

**POST** `/register`

#### Request Body

```json
{
  "username": "mona",
  "password": "123",
  "firstName": "Mona"
}
```

#### Success Response

```json
{
  "message": "user was registered successfully"
}
```

#### Validation Error Example

```json
{
  "error": "username is required"
}
```

Status code: `422`

---

### 2. Login User

**POST** `/login`

#### Request Body

```json
{
  "username": "mona",
  "password": "123"
}
```

#### Success Response

```json
{
  "message": "logged in successfully",
  "profile": {
    "name": "mona"
  }
}
```

#### Invalid Credentials Response

```json
{
  "error": "invalid credentials"
}
```

Status code: `401`

---

### 3. Get All Todos

**GET** `/todos`

#### Success Response

```json
[
  {
    "id": 1,
    "title": "study express",
    "username": "mona",
    "status": "pending"
  }
]
```

---

### 4. Create Todo

**POST** `/todos`

#### Request Body

```json
{
  "title": "finish lab 3",
  "username": "mona"
}
```

#### Success Response

```json
{
  "message": "todo created successfully",
  "todo": {
    "id": 1,
    "title": "finish lab 3",
    "username": "mona",
    "status": "pending"
  }
}
```

#### Possible Errors

```json
{
  "error": "title is required"
}
```

```json
{
  "error": "username is required"
}
```

```json
{
  "error": "user does not exist"
}
```

```json
{
  "error": "user is not logged in"
}
```

---

### 5. Delete Todo

**DELETE** `/todos/:id`

#### Request Example

```bash
DELETE /todos/1
```

#### Request Body

```json
{
  "username": "mona"
}
```

#### Success Response

```json
{
  "message": "todo deleted successfully"
}
```

#### Possible Errors

```json
{
  "error": "username is required"
}
```

```json
{
  "error": "todo not found"
}
```

```json
{
  "error": "you do not own this todo"
}
```

---

### 6. Edit Todo

**PATCH** `/todos/:id`

#### Request Example

```bash
PATCH /todos/1
```

#### Request Body

```json
{
  "username": "mona",
  "title": "study node js",
  "status": "done"
}
```

#### Success Response

```json
{
  "message": "todo was edited successfully"
}
```

#### Invalid Attributes Response

```json
{
  "error": "invalid attributes"
}
```

---

## Middleware

### Logger Middleware

Logs:
- request URL
- request method
- current time

Example log:

```bash
Time: 2026-05-31T10:00:00.000Z | Method: GET | URL: /todos
```

---

## Global Error Handler

If any internal server error happens, the API returns:

```json
{
  "error": "internal server error"
}
```

Status code: `500`

---

## Data Storage

This project uses local JSON files as a simple database.

### `data/users.json`
Stores users data.

### `data/todos.json`
Stores todos data.

Example:

```json
[]
```

---

## Testing with Postman

You can test all endpoints using Postman.

Suggested order:
1. Register a user
2. Login the user
3. Create a todo
4. Get todos
5. Edit a todo
6. Delete a todo

---

## Notes

- This project uses async methods with `fs/promises`
- No database is used
- No authentication tokens are used
- Login state is stored in `users.json` using `loggedIn: true/false`

---

## Technologies Used

- Node.js
- Express.js
- Nodemon
- fs/promises

---
