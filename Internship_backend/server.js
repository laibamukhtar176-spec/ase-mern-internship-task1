const express = require('express');
const cors = require('cors'); 

const app = express();
const PORT = 5000;

app.use(cors()); 

app.get('/', (req, res) => {
    res.send('Welcome to Allied Software Engineers Internship');
});

app.get('/api/company', (req, res) => {
    res.json({
        companyName: "Allied Software Engineers",
        location: "Pakistan"
    });
});

app.get('/api/intern', (req, res) => {
    res.json({
        name: "Laiba Mukhtar", 
        domain: "Web Development/DevOps",
        batch: "1st July 2026",
        supervisor: "Muhammad Ahsan Ali"
    });
});

app.get('/api/tasks', (req, res) => {
    res.json({
        tasks: [
            "Task 1: Setup a Node.js and Express backend server on port 5000.",
            "Task 2: Build a React frontend dashboard to display intern cards.",
            "Task 3: Connect the React dashboard to the Express backend API."
        ]
    });
});

app.listen(PORT, () => {
    console.log(`Server is successfully running on http://localhost:${PORT}`);
});