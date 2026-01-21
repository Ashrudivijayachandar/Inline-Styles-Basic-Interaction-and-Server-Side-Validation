// Simple Node.js server with Express
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware to parse JSON data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (HTML, CSS, JS)
app.use(express.static(path.join(__dirname)));

// Temporary storage for user data (array)
var registeredUsers = [];

// Home route - serve the HTML form
app.get('/', function(req, res) {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Form submission route with server-side validation
app.post('/submit', function(req, res) {
    console.log('Received form data:', req.body);
    
    // Get data from request body
    var fullname = req.body.fullname;
    var email = req.body.email;
    var phone = req.body.phone;
    var age = req.body.age;
    var password = req.body.password;
    
    // Server-side validation
    var errors = [];
    
    // Validate full name
    if (!fullname || fullname.trim() === '') {
        errors.push('Full name is required');
    } else if (fullname.length < 3) {
        errors.push('Full name must be at least 3 characters');
    }
    
    // Validate email
    if (!email || email.trim() === '') {
        errors.push('Email is required');
    } else if (!email.includes('@') || !email.includes('.')) {
        errors.push('Email must be valid');
    } else {
        // Check if email already exists
        var emailExists = false;
        for (var i = 0; i < registeredUsers.length; i++) {
            if (registeredUsers[i].email === email) {
                emailExists = true;
                break;
            }
        }
        if (emailExists) {
            errors.push('Email already registered');
        }
    }
    
    // Validate phone number
    if (!phone || phone.trim() === '') {
        errors.push('Phone number is required');
    } else {
        var phoneDigits = phone.replace(/[^0-9]/g, '');
        if (phoneDigits.length < 10) {
            errors.push('Phone number must be at least 10 digits');
        }
    }
    
    // Validate age
    var ageNum = parseInt(age);
    if (!age || isNaN(ageNum)) {
        errors.push('Age must be a number');
    } else if (ageNum < 18) {
        errors.push('You must be at least 18 years old');
    } else if (ageNum > 100) {
        errors.push('Age must be less than 100');
    }
    
    // Validate password
    if (!password || password.trim() === '') {
        errors.push('Password is required');
    } else if (password.length < 6) {
        errors.push('Password must be at least 6 characters');
    }
    
    // Check if there are any validation errors
    if (errors.length > 0) {
        // Send error response
        res.json({
            success: false,
            message: errors.join(', ')
        });
    } else {
        // All validations passed - store the data
        var newUser = {
            id: registeredUsers.length + 1,
            fullname: fullname,
            email: email,
            phone: phone,
            age: ageNum,
            registeredAt: new Date().toISOString()
        };
        
        registeredUsers.push(newUser);
        
        console.log('User registered successfully:', newUser);
        console.log('Total registered users:', registeredUsers.length);
        
        // Send success response
        res.json({
            success: true,
            message: 'Registration successful! Welcome ' + fullname
        });
    }
});

// Route to view all registered users (for testing)
app.get('/users', function(req, res) {
    res.json({
        totalUsers: registeredUsers.length,
        users: registeredUsers
    });
});

// Route to clear all users (for testing)
app.get('/clear', function(req, res) {
    registeredUsers = [];
    res.json({
        success: true,
        message: 'All users cleared'
    });
});

// Start the server
app.listen(PORT, function() {
    console.log('Server is running on http://localhost:' + PORT);
    console.log('Open your browser and go to http://localhost:' + PORT);
});
