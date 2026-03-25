const express = require("express"); 
const cors = require("cors"); 
const app = express; 
const PORT = 3000; 

app.use(); 

app.use(express.json()); 

app.post('/api/login', (req, res) => {
    const { name, email, password } = req.body;

    console.log("Data is get from frontend"); 
    console.log("Name:", name); 
    console.log("Email", email); 
    console.log("Password", password); 

    if (name && email && password) {
        res.json({"message": "Succes exit!", success: true});
    } else {
        res.status(400).json({ message: "Error: data is not complete", success: false});
    }
});


app.listen(PORT, () => {
    console.log('Server is running on http://localhost:${PORT}');
});