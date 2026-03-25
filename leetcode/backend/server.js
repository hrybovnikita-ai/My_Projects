const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());



const problems = [
    { id: 1, title: "Two Sum", difficulty: "Easy", status: "OK", acceptance: "52.8%" },
    { id: 2, title: "Add Two Numbers", difficulty: "Medium", status: "-", acceptance: "42.5%" },
    { id: 3, title: "Longest Substring Without Repeating Characters", difficulty: "Medium", status: "-", acceptance: "34.6%" },
    { id: 4, title: "Median of Two Sorted Arrays", difficulty: "Hard", status: "-", acceptance: "38.4%" }
];


const courses = [
    { id: 'beginner-guide', title: "The LeetCode Beginner's Guide", price: "0.00", icon: "💻" },
    { id: 'arrays-101', title: "Arrays 101", price: "19.99", icon: "🔢" },
    { id: 'binary-tree', title: "Binary Tree", price: "24.99", icon: "🌳" },
    { id: 'top-interview', title: "Top Interview Questions", price: "49.99", icon: "🔥" }
];



app.get('/', (req, res) => {
    res.send('Hello! This is LeetCode Server 🚀');
});

app.get('/problems', (req, res) => {
    res.json(problems);
});


app.get('/api/courses', (req, res) => {
    res.json(courses);
});

app.get('/api/courses/:id', (req, res) => {
    const course = courses.find(c => c.id === req.params.id);
    if (course) {
        res.json(course);
    } else {
        res.status(404).json({ message: "Course not found" });
    }
});

app.get('/problem/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const problem = problems.find(p => p.id === id);
    if (problem) {
        res.json(problem);
    } else {
        res.status(404).json({ message: "Problem not found" });
    }
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    res.json({ token: "fake-jwt-token", username: username });
});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});