const express = require('express');
const fs = require('fs/promises');
const path = require('path');
const router = express.Router();

const usersFilePath = path.join(__dirname, "..", "data", "users.json");
const todosFilePath = path.join(__dirname, "..", "data", "todos.json");

router.get("/todos", async (req, res, next) => {
    try {  

        const todosData = await fs.readFile(todosFilePath, "utf-8");
        const todos = JSON.parse(todosData);

        res.json(todos);


       }

    catch (err) {
        next(err);
    }
});



router.post("/todos", async (req, res, next) => {

    try {

        const {title, username} = req.body;

        if (!title || !username) {
            return res.status(422).json({
                error: "Title and username are required"
            })
        }

        const usersData = await fs.readFile(usersFilePath, "utf-8")
        const users = JSON.parse(usersData);

        const todosData = await fs.readFile(todosFilePath, "utf-8");
        const todos = JSON.parse(todosData);


        const user = users.find(user => user.username === username);
        if (!user) {
            return res.status(404).json({
                error: "User not found"
            })
        }

        if(!user.loggedIn) {
            return res.status(401).json({
                error: "User not logged in"
            })
        }

        const newTodoId = todos.length > 0 ?
         todos[todos.length - 1].id + 1 : 1;
        const newTodo = {
            id: newTodoId,
            title: title,
            username: username,
            status: "pending"
        }

        todos.push(newTodo);
        await fs.writeFile(todosFilePath, JSON.stringify(todos, null, 2));

        res.status(201).json({
            message: "Todo created successfully",
            todo: newTodo
        })

    }

    catch (err) {
        next(err);
    }

});



router.delete("/todos/:id", async (req, res, next) =>{

    try {
        const todoId = Number(req.params.id);
        const {username} = req.body;

        if (!username) {
            return res.status(422).json({
                error: "Username is required"
            })
        }

        const usersData = await fs.readFile(usersFilePath, "utf-8")
        const users = JSON.parse(usersData);

        const todosData = await fs.readFile(todosFilePath, "utf-8");
        const todos = JSON.parse(todosData);

        const user = users.find(user => user.username === username);
        if (!user) {
            return res.status(404).json({
                error: "User not found"
            })
        }

        if(!user.loggedIn) {
            return res.status(401).json({
                error: "User not logged in"
            })
        }

        const todo = todos.find(todo => todo.id === todoId);
        if (!todo) {
            return res.status(404).json({
                error: "Todo not found"
            })
        }

        if(todo.username !== username) {
            return res.status(403).json({
                error: "you do not own this todo"
            })
        }

        const newTodos = todos.filter(todo => todo.id !== todoId);
        await fs.writeFile(todosFilePath, JSON.stringify(newTodos, null, 2));
        res.json({
            message: "Todo deleted successfully"
        });
    }

    catch (err) {
            next(err);
        }

})



router.patch("/todos/:id", async (req, res, next) => {

    try {
        const todoId = Number(req.params.id);
        const {username, title, status} = req.body;
        if (!username) {
            return res.status(422).json({
                error: "Username is required"
            })
        }

        const requestBodyKeys = Object.keys(req.body);
        const allowedKeys = ["username", "title", "status"];
        
        const hasInvalidKeys = requestBodyKeys
        .some(key => !allowedKeys.includes(key));

        if (hasInvalidKeys) {
            return res.status(400).json({
                error: "invalid attributes"
            })
        }

        const usersData = await fs.readFile(usersFilePath, "utf-8")
        const users = JSON.parse(usersData);

        const todosData = await fs.readFile(todosFilePath, "utf-8");
        const todos = JSON.parse(todosData);

        const user = users.find(user => user.username === username);
        if (!user) {
            return res.status(404).json({
                error: "User not found"
            })
        }

        if(!user.loggedIn) {
            return res.status(401).json({
                error: "User not logged in"
            })
        }

        const todo = todos.find(todo => todo.id === todoId);
        if (!todo) {
            return res.status(404).json({
                error: "Todo not found"
            })
        }

        if(todo.username !== username) {
            return res.status(403).json({
                error: "you do not own this todo"
            })
        }

        if(title !== undefined) {
            todo.title = title;
        }

        if(status !== undefined) {
            todo.status = status;
        }

        await fs.writeFile(todosFilePath, JSON.stringify(todos, null, 2));
        res.json({
            message: "Todo updated successfully",
            todo: todo
        });
    }
    catch (err) {
        next(err);
    }
})

module.exports = router;