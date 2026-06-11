/**
 * Contact Routes
 * Handles contact form submissions
 */

const express = require('express');
const router = express.Router();

// POST route for contact form submission
router.post('/', (req, res) => {
    const { name, email, message } = req.body;
    
    // Validate required fields
    if (!name || !email || !message) {
        return res.status(400).json({ 
            success: false, 
            message: 'Please fill in all required fields' 
        });
    }
    
    // Log form data (simulate sending message)
    console.log('=== New Contact Form Submission ===');
    console.log(`Name: ${name}`);
    console.log(`Email: ${email}`);
    console.log(`Message: ${message}`);
    console.log('==================================');
    
    // Simulate successful submission
    // In production, you would send email or save to database
    setTimeout(() => {
        console.log(`Message from ${name} (${email}) has been logged successfully!`);
    }, 100);
    
    // Send success response
    res.status(200).json({ 
        success: true, 
        message: 'Thank you for your message! I will get back to you soon.' 
    });
});

module.exports = router;
