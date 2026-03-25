const express = require("express"); 
const cors = require("cors"); 

const app = express(); 
const PORT = 3000; 

app.use(cors()); 
app.use(express.json()); 

app.get("/", (req, res) => {
    res.send("Backend is running!");
}); 


app.post("/check-age", (req, res) => {
    const age = Number(req.body.age); 

    if (!age) {
        return res.status(400).json({
            message: "Please enter a valid age"
        }); 
    }

    let message = ""; 

    if (age < 18) {
        message =  "You are under 18."; 
    } else if (age <= 60) {
        message = "You are an adult."; 
    } else {
        message = "You are a senior.";
    }

    res.json({ message }); 
}); 

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
