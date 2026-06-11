/**
 * Freelancer Portfolio Website - Server
 * Node.js with Express backend
 */

const express = require('express');
const path = require('path');
const contactRoutes = require('./routes/contact');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
// Parse JSON bodies (built-in express.json() - body-parser alternative)
app.use(express.json());

// Parse URL-encoded bodies (for form submissions)
app.use(express.urlencoded({ extended: true }));

// Serve static files from /public directory
app.use(express.static(path.join(__dirname, 'public')));

// Use contact routes
app.use('/contact', contactRoutes);

// Serve index.html for the root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log('Press Ctrl+C to stop the server');
});

module.exports = app;
