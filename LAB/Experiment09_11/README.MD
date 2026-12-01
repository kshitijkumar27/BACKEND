# Experiments 09, 10 & 11: Asynchronous Data Exchange and Interactive Web Development

## Experiment Information

| Parameter | Details |
|---|---|
| Course | Backend Development Laboratory |
| Course Code | CSFS3008P |
| Experiment Numbers | 9, 10 and 11 (Combined) |
| Experiment Title | AJAX, XML, JSON, jQuery and Interactive Web Development |
| Bloom's Taxonomy | Understand (L2), Apply (L3), Analyze (L4) |
| Suggested Duration | 3–4 Laboratory Hours |
| Prerequisites | HTML, CSS, JavaScript, DOM and basic JSON |

## Aim

To develop an interactive website using **HTML, CSS and JavaScript** that retrieves and displays data asynchronously using AJAX.

The experiment also demonstrates:

- XML and JSON data processing
- jQuery-based DOM manipulation
- AJAX operations
- Fetch API
- Asynchronous communication between a web client and server
- Frontend consumption of backend API data

---

## Learning Outcomes

After completing this experiment, students will be able to:

1. Explain AJAX and its role in modern web applications.
2. Differentiate XML and JSON as data-interchange formats.
3. Retrieve and process data asynchronously using JavaScript.
4. Use jQuery to select, manipulate and update HTML elements.
5. Implement AJAX operations using the jQuery library.
6. Develop an interactive website that separates presentation, application logic and data.
7. Explain how a frontend consumes data from a backend API.
8. Use AI coding assistants to generate, test and critically review code.

---

# Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure of the website |
| CSS3 | Styling and layout |
| JavaScript | Application logic |
| AJAX | Asynchronous data exchange |
| Fetch API | Retrieving data using modern JavaScript |
| XML | Hierarchical data representation |
| JSON | Lightweight data interchange |
| jQuery | DOM manipulation and AJAX utilities |
| Browser DevTools | Inspecting requests, responses and errors |

---

# AJAX

**AJAX (Asynchronous JavaScript and XML)** is a technique that allows a web page to communicate with a server and retrieve data **without reloading the complete webpage**.

The basic communication process demonstrated in this experiment is:

```text
User Interaction
       ↓
HTML / JavaScript
       ↓
 AJAX / Fetch / jQuery
       ↓
     Server
       ↓
 XML / JSON Response
       ↓
 JavaScript Processing
       ↓
   DOM Updated
```

This allows web applications to provide a more interactive user experience.

---

# Asynchronous Data Exchange

Traditional webpages may require a complete page reload to retrieve new information.

With asynchronous communication, JavaScript can request data in the background while the user continues interacting with the page.

The retrieved information can then be used to update only the required part of the DOM.

---

# JSON

**JSON (JavaScript Object Notation)** is a lightweight data-interchange format commonly used for communication between frontend applications and backend APIs.

Example:

```json
{
    "name": "Kshitij",
    "course": "Backend Development"
}
```

JSON is commonly used because it is compact and works naturally with JavaScript.

---

# XML

**XML (Extensible Markup Language)** represents information using a hierarchical tag-based structure.

Example:

```xml
<student>
    <name>Kshitij</name>
    <course>Backend Development</course>
</student>
```

This experiment demonstrates how XML data can be retrieved and processed by a web application.

---

# XML vs JSON

| XML | JSON |
|---|---|
| Uses tags | Uses key-value pairs and arrays |
| Hierarchical document structure | Lightweight data structure |
| Generally more verbose | Generally more compact |
| Requires XML parsing | Integrates naturally with JavaScript |
| Used for structured document/data exchange | Widely used with modern web APIs |

---

# Fetch API

The **Fetch API** provides a modern JavaScript interface for retrieving resources asynchronously.

A typical request follows the pattern:

```javascript
fetch("data.json")
    .then(response => response.json())
    .then(data => {
        console.log(data);
    })
    .catch(error => {
        console.error(error);
    });
```

The returned data can then be processed and displayed dynamically on the webpage.

---

# jQuery

**jQuery** is a JavaScript library that simplifies:

- DOM selection
- DOM manipulation
- Event handling
- AJAX operations

It provides concise methods for interacting with HTML elements and retrieving remote data.

---

# jQuery AJAX

jQuery provides AJAX utilities that simplify asynchronous communication.

A typical request can be performed using:

```javascript
$.ajax({
    url: "data.json",
    success: function(data) {
        console.log(data);
    }
});
```

The received information can then be used to update the webpage dynamically.

---

# DOM Manipulation

After data is retrieved, JavaScript or jQuery can modify the DOM to display the received information.

This allows the webpage to change dynamically without performing a full page refresh.

The general process is:

```text
Retrieve Data
     ↓
Process Response
     ↓
Select DOM Element
     ↓
Create / Modify Content
     ↓
Display Updated Information
```

---

# Frontend and Backend Communication

The experiment demonstrates the basic architecture used by modern web applications:

```text
┌───────────────────────┐
│       Frontend        │
│ HTML + CSS + JS       │
└──────────┬────────────┘
           │
           │ AJAX / Fetch
           ↓
┌───────────────────────┐
│      Backend API      │
└──────────┬────────────┘
           │
           │ JSON / XML
           ↓
┌───────────────────────┐
│       Frontend        │
│ Process + Update DOM  │
└───────────────────────┘
```

The frontend sends a request to the backend, receives data, processes the response, and updates the user interface.

---

# Separation of Responsibilities

The experiment demonstrates separation between:

### Presentation

HTML and CSS define the structure and visual appearance of the website.

### Application Logic

JavaScript and jQuery control application behavior and user interactions.

### Data

XML and JSON are used to represent and exchange information.

---

## Running the Experiment

> **Important:** The project should be executed through a local HTTP server instead of opening `index.html` directly using the `file://` protocol.

Browsers commonly restrict local file requests for security reasons.

### Using VS Code Live Server

1. Open the experiment folder in Visual Studio Code.
2. Install the **Live Server** extension if required.
3. Right-click `index.html`.
4. Select **Open with Live Server**.
5. The application will open through a local HTTP server.
6. Open Browser DevTools to inspect requests, responses and errors.

---

## Using Browser DevTools

Browser Developer Tools can be used to inspect asynchronous communication.

Open DevTools using:

```text
F12
```

Useful sections include:

- **Console** — JavaScript messages and errors
- **Network** — AJAX and Fetch requests
- **Elements** — DOM changes
- **Sources** — JavaScript debugging

---

## Key Concepts Demonstrated

- Asynchronous JavaScript
- AJAX
- Fetch API
- XML
- JSON
- jQuery
- jQuery AJAX
- DOM Manipulation
- Client–Server Communication
- HTTP Requests
- API Data Consumption
- Dynamic Web Content
- Data Interchange
- Browser DevTools
- Separation of Presentation, Logic and Data

---

## Result

Successfully studied and implemented **asynchronous data exchange and interactive web development** using HTML, CSS, JavaScript, AJAX, Fetch API, XML, JSON and jQuery.

The combined experiments demonstrate how a frontend application can retrieve data asynchronously, process XML or JSON responses, manipulate the DOM, and communicate with backend services without requiring a complete webpage reload.

---

**Kshitij Kumar**  
**SAP ID: 590011593**