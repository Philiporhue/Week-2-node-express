
const express = require('express');
const dotenv = require('dotenv');
const path = require('path');
dotenv.config(); 

// Create an Express application
const app = express();

// JSON parsing middleware
app.use(express.json());

// Custom logging middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Static file middleware
app.use(express.static(path.join(__dirname, 'public')));

// Define the port
const PORT = process.env.PORT || 3000;

// Create a GET route
app.get('/', (req, res) => {
    res.send('My week 2 API!');
});


// POST /user
app.post('/user', (req, res) => {
    const { name, email } = req.body;

    // Check if name or email is missing
    if (!name || !email) {
        return res.status(400).send('Name and email are required!');
    }

    res.send(`Hello, ${name}!`);
});


// GET /user/:id
app.get('/user/:id', (req, res) => {
    const { id } = req.params;

    res.send(`User ${id} profile.`);
}); 


// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
 