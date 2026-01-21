# Task 2: Form Validation Project

This is a simple registration form with inline styles, client-side validation, and server-side validation.

## Features

- HTML form with inline CSS styles
- Client-side validation using inline JavaScript
- Server-side validation with Node.js and Express
- Temporary data storage in server memory

## How to Run

1. Open terminal/command prompt in this folder

2. Install the required packages:
   ```
   npm install
   ```

3. Start the server:
   ```
   npm start
   ```

4. Open your browser and go to:
   ```
   http://localhost:3000
   ```

## What the Form Validates

**Client-Side (JavaScript):**
- Full name is not empty
- Email has @ and . symbols
- Phone number has at least 10 digits
- Age is between 18 and 100
- Password is at least 6 characters
- Password confirmation matches

**Server-Side (Node.js):**
- Full name is at least 3 characters
- Email is valid and not already registered
- Phone number has at least 10 digits
- Age is between 18 and 100
- Password is at least 6 characters

## Testing the App

1. Try submitting empty form - you'll see error messages
2. Fill in invalid data (wrong email, short password) - validation will catch it
3. Fill in valid data - form will submit successfully
4. Try registering with the same email twice - server will reject it

## Viewing Registered Users

To see all registered users, go to:
```
http://localhost:3000/users
```

To clear all users, go to:
```
http://localhost:3000/clear
```

## Files

- `index.html` - Form with inline styles and JavaScript
- `server.js` - Node.js server with validation logic
- `package.json` - Project dependencies

## Notes

- Data is stored in memory (array), so it will be lost when server restarts
- This is a beginner-level project for learning purposes
- Passwords are stored as plain text (not for real use!)
