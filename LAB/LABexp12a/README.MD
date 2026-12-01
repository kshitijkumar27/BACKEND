# Experiment 12: Node.js, Express.js, and EJS Templating

## Objective

To understand and implement **server-side JavaScript using Node.js**, build RESTful APIs with **Express.js**, handle HTTP requests and responses, work with URL parameters and POST data, implement **EJS templating**, and use development tools such as **Nodemon**.

---

## Technologies Used

- Node.js
- Express.js
- EJS
- JavaScript
- HTTP
- JSON
- REST API concepts
- Nodemon

---

## Overview

This experiment demonstrates backend development using **Node.js and Express.js**.

The application creates an Express server running on:

```text
http://localhost:3000
```

It demonstrates:

- Express server creation
- GET requests
- POST requests
- Plain text responses
- HTML responses
- JSON responses
- URL parameters
- Query parameters
- Request body handling
- Basic login validation
- Calculator API
- EJS templates
- Dynamic pages

---

# 1. Creating the Express Server

Express is imported and an application is created:

```javascript
const express = require('express');
const app = express();
const PORT = 3000;
```

The server starts using:

```javascript
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
```

---

# 2. Middleware

The application uses middleware for processing JSON and URL-encoded request data.

```javascript
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
```

`express.json()` allows the server to process JSON request bodies.

`express.urlencoded()` allows the server to process URL-encoded form data.

---

# 3. EJS Configuration

EJS is configured as the application's view engine.

```javascript
app.set('view engine', 'ejs');
app.set('views', './views');
```

This allows Express to render dynamic HTML pages using EJS templates.

---

# 4. GET Requests

The application demonstrates multiple GET endpoints.

## Root Route

```javascript
app.get('/', (req, res) => {
    res.send('Welcome to Express Server!');
});
```

Endpoint:

```text
GET /
```

Returns a welcome message.

---

## Plain Text Response

```javascript
app.get('/text', (req, res) => {
    res.send('This is plain text response');
});
```

Endpoint:

```text
GET /text
```

Returns a plain text response.

---

## HTML Response

```javascript
app.get('/html', (req, res) => {
    res.send('<h1>HTML Response</h1><p>This is HTML content</p>');
});
```

Endpoint:

```text
GET /html
```

Returns HTML content directly from the Express server.

---

# 5. JSON Response

Express can return JSON using `res.json()`.

```javascript
app.get('/json', (req, res) => {
    res.json({
        message: 'This is JSON response',
        status: 'success',
        data: {
            name: 'Student',
            course: 'Backend Development'
        }
    });
});
```

Endpoint:

```text
GET /json
```

The server returns structured JSON data to the client.

---

# 6. URL Parameters

Dynamic values can be passed as part of the URL.

```javascript
app.get('/user/:id', (req, res) => {
    const userId = req.params.id;

    res.json({
        message: 'User details',
        userId: userId
    });
});
```

Example:

```text
GET /user/101
```

The value `101` is available through:

```javascript
req.params.id
```

---

# 7. Query Parameters

The `/search` endpoint demonstrates query parameters.

```javascript
app.get('/search', (req, res) => {
    const { q, page, limit } = req.query;

    res.json({
        searchQuery: q,
        page: page || 1,
        limit: limit || 10
    });
});
```

Example:

```text
/search?q=node&page=1&limit=10
```

Query parameters are accessed using:

```javascript
req.query
```

---

# 8. Calculator API

The application includes a calculator endpoint.

```text
GET /calculate
```

It accepts:

- `num1`
- `num2`
- `operation`

Supported operations are:

- Addition
- Subtraction
- Multiplication
- Division

Example:

```text
/calculate?num1=10&num2=5&operation=add
```

For this request, the result is:

```text
15
```

The application uses a `switch` statement to determine the required mathematical operation.

Division also checks whether the second number is zero.

---

# 9. POST Requests

The application demonstrates how Express handles data sent using HTTP POST requests.

## Registration

Endpoint:

```text
POST /register
```

The server extracts:

```javascript
const { username, email, password } = req.body;
```

and returns a JSON response containing the username and email.

```javascript
res.json({
    message: 'Registration successful',
    user: { username, email }
});
```

---

# 10. Login

Endpoint:

```text
POST /login
```

The request body contains:

```javascript
const { email, password } = req.body;
```

The demonstration checks the supplied credentials.

For valid credentials, the server returns:

```javascript
{
    success: true,
    message: 'Login successful',
    token: 'sample-jwt-token'
}
```

For invalid credentials, the server returns HTTP status:

```text
401 Unauthorized
```

with:

```javascript
{
    success: false,
    message: 'Invalid credentials'
}
```

> The token and credentials in this experiment are demonstration values used for learning request handling.

---

# 11. EJS Home Page

The `/home` endpoint renders an EJS template.

```javascript
app.get('/home', (req, res) => {
    res.render('home', {
        title: 'Home Page',
        heading: 'Welcome to EJS Templating',
        message: 'EJS makes it easy to generate dynamic HTML'
    });
});
```

The server passes dynamic values to the `home` template.

---

# 12. Dynamic Users Page

The `/users` endpoint creates an array of users and passes it to an EJS template.

```javascript
const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com' }
];
```

It is rendered using:

```javascript
res.render('users', { users });
```

This demonstrates how server-side data can be displayed dynamically using EJS.

---

# 13. Dynamic User Profile

The application also contains a dynamic profile endpoint:

```text
GET /profile/:id
```

The ID is obtained using:

```javascript
req.params.id
```

The user information is then passed to:

```javascript
res.render('profile', { user });
```

This demonstrates the combination of:

**URL Parameter → Express Route → Data → EJS Template → Dynamic HTML**

---

## Available Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Welcome message |
| GET | `/text` | Plain text response |
| GET | `/html` | HTML response |
| GET | `/json` | JSON response |
| GET | `/user/:id` | Retrieve user ID from URL |
| GET | `/search` | Process query parameters |
| GET | `/calculate` | Perform calculation |
| POST | `/register` | Process registration data |
| POST | `/login` | Process login data |
| GET | `/home` | Render EJS home page |
| GET | `/users` | Render users list |
| GET | `/profile/:id` | Render dynamic user profile |

---

## Request and Response Flow

```text
Client / Browser
       │
       │ HTTP Request
       ▼
┌──────────────────┐
│ Express.js Server│
└────────┬─────────┘
         │
         ├── Route
         ├── Parameters
         ├── Query
         └── Request Body
              │
              ▼
      Application Logic
              │
              ▼
        HTTP Response
         /         \
        /           \
     JSON          EJS
      │             │
      └──────┬──────┘
             ▼
        Client / Browser
```

---

## How to Run

### 1. Open the Project

Open the Experiment 12 folder in Visual Studio Code.

### 2. Install Dependencies

Run:

```bash
npm install
```

### 3. Start the Server

Run the application using the start command configured for the project, or execute the server file with Node.js.

For example, if the server file is `app.js`:

```bash
node app.js
```

### 4. Open the Application

Open:

```text
http://localhost:3000
```

The Express server will handle requests on port `3000`.

---

## Testing the Application

GET endpoints can be tested directly from the browser.

For example:

```text
http://localhost:3000/json
```

```text
http://localhost:3000/user/101
```

```text
http://localhost:3000/search?q=node&page=1&limit=10
```

```text
http://localhost:3000/calculate?num1=10&num2=5&operation=add
```

POST endpoints such as `/register` and `/login` require POST request data and can be tested using an appropriate HTTP client.

---

## Key Concepts Demonstrated

- Server-side JavaScript
- Node.js
- Express.js
- Express routing
- HTTP GET requests
- HTTP POST requests
- Request and response handling
- `req.params`
- `req.query`
- `req.body`
- JSON responses
- HTTP status codes
- Express middleware
- REST API concepts
- EJS templating
- Dynamic HTML generation
- URL parameters
- Query parameters

---

## Result

Successfully implemented a server-side JavaScript application using **Node.js and Express.js**.

The experiment demonstrates HTTP request and response handling, GET and POST routes, URL and query parameters, JSON responses, basic API operations, and dynamic server-side page generation using **EJS templates**.

---

**Kshitij Kumar**  
**SAP ID: 590011593**