const express = require('express');
const fs = require('fs/promises');
const path = require('path');
const router = express.Router();

const userFilePath = path.join(__dirname, "..", "data", "users.json");


router.post("/register", async (req, res, next) => {
    try {
        const { username, password, firstname} = req.body;

        if (!username || !password || !firstname) {
            return res.status(422).json({
                error: "Username, password, and firstname are required"
            })
        }

        const usersData = await fs.readFile(userFilePath, "utf-8");
        const users = JSON.parse(usersData);

        const userExists = users.find(user => user.username === username);

        if (userExists) {
            return res.status(409).json({
                error: "User already exists"
            })
        }

        const newUser = {
            username: username,
            password: password,
            firstname: firstname,
            loggedIn: false
        }
        users.push(newUser);
        await fs.writeFile(userFilePath, JSON.stringify(users, null, 2));

        res.json({
            message: "User registered successfully"
        })
    }
    catch (err) {
        next(err);
    }
});



router.post("/login", async (req, res, next) =>{
    try {


        const {username, password} = req.body;
        if (!username || !password) {
            return res.status(422).json({
                error: "Username and password are required"
            })
        }

        const usersData = await fs.readFile(userFilePath, "utf-8");
        const users = JSON.parse(usersData);

        const user = users.find(
            user => user.username === username && 
            user.password === password
        );

        if (!user) {
            return res.status(401).json({
                error: "Invalid username or password"
            });
        }
        user.loggedIn = true;
        await fs.writeFile(userFilePath, JSON.stringify(users, null, 2));
        res.json({
            message: "Login successful",
            profile: {
                name: user.firstname,
                username: user.username 
            }
        })
    }  
    catch (err) {
        next(err);
    }
})


module.exports = router;