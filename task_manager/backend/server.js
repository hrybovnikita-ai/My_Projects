const express = require("express"); 
const cors = require("cors"); 
const app = express(); 


const PORT = 3000;

const tasks = [];

const users = [
    {id: 1, name: "Ivan"}, 
    {id: 2, name: "Artem"},
];

app.use(cors());  
app.use(express.json()); 


app.get("/getusers", (req, res) => {
    res.json(users);
});

app.get("/gettasks", (req, res) => {
    res.json(tasks);
});

app.post("/send", (req, res) => {
    try {
        const { text } = req.body;
        if (!text || typeof text !== "string") {
            return res.status(400).json({ success: false, message: "Text is required" });
        }
        const task = { id: tasks.length + 1, text: text.trim() };
        tasks.push(task);
        res.json({ success: true, task, tasks });
    } catch (err) {
        res.status(500).json({ success: false, message: "Server error" });
    }
});


app.post("/adduser", (req, res) => {
    const { name } = req.body; 
    if (name) {
        users.push({ id: users.length + 1, name }); 
        res.json({ success: true, users }); 
    } else {
        res.json({ success: false, message: "Enter your name" });
    }
});


app.delete("/users", (req, res) => {
    const { id } = req.params; 
    const userIndex = users.findIndex(u => u.id === parseInt(id)); 

    if (userIndex === -1) {
        return res.status(404).json({ message: "User not found "});
    }

    const deleteUser = users.splice(userIndex, 1); 
    res.json({ message: "User deleted", user: deleteUser[0] });
});

app.get("/", (req, res) => {
    res.send("Connecting!");
});


app.get("/getusers", (req, res) => {
    res.json(users);
});



app.listen(PORT, () => {
    console.log('Server is running on http://localhost:3000');
});
