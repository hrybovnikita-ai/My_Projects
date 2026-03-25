const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken"); 

const app = express();
const PORT = 5000;
const SECKRET_KEY = "my_super_secret_key";

app.use(cors());
app.use(express.json());

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization']; 
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: "Access Denied: No Token Provied!"});
    }

    jwt.verify(token, SECKRET_KEY, (err, user) => {
        if (err) {
            return res.status(403).json({ message: "Invalid Token" });
        }
        req.user = user; 
        next();
    });
};

app.get("/", (req, res) => res.send("Server is running!"));

app.get("/hello", (req, res) => {
    res.json({
        message: "Hello, from server!",
        time: new Date().toDateString(),
        query: req.query
    });
});



app.post("/login", (req, res) => {
    const { username } = req.body;

    if (!username) {
        return res.status(400).send("Username is required");
    }

    const user = { name: username }; 
    const accessToken = jwt.sign(user, SECKRET_KEY, { expiresIn: '1h' });

    res.json({ accessToken: accessToken });
});


app.get("/users", authenticateToken, (req, res) => {
    const users = [
        { name: "Jake" }, 
        { name: "Jeff" }, 
        { name: "Alex" }, 
        { name: "Stive" }, 
        { name: "Tom" },
    ];
    res.json({
        message: `Protected data for user: ${req.user.name}`,
        data: users
    });
});


app.get("/help", (req, res) => res.send("Need help?"));

app.post("/data", (req, res) => {
    console.log("Get data:", req.body);
    res.json({
        status: "success",
        received: req.body,
        message: "Data is fully complete"
    });
});

app.get("/about", (req, res) => res.send("We company build many projects."));

app.get("/explaine", (req, res) => {
    console.log("Explanation route accessed"); 
    const message = "404: Not Found, 500: Server Error, 200: Success, 201: Created";
    res.json({ message: message });
});

app.listen(PORT, () => {
    console.log(`Server is start on http://localhost:${PORT}`);
});
