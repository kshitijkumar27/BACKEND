# Assignment 1: Notes / Todo App

## Objective

Build a fully functional **Notes / Todo application** using only frontend technologies — **HTML, CSS, and JavaScript** — with `localStorage` for data persistence.

The application allows users to create, view, edit, and delete notes while ensuring that saved notes remain available even after the browser is refreshed.

---

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Browser Local Storage (`localStorage`)

No backend server or external database is required.

---

## Core Requirements

The application implements the following functionality:

- Add a new note
- Display all saved notes
- Load saved notes automatically when the page opens
- Edit an existing note
- Delete individual notes
- Store notes using `localStorage`
- Preserve data after page refresh
- Maintain note creation and modification timestamps

---

## Note Data Structure

Each note contains the following information:

```javascript
{
    id: Date.now(),
    text: "My first note",
    createdAt: new Date().toISOString(),
    updatedAt: null
}
```

### Properties

| Property | Purpose |
|---|---|
| `id` | Unique identifier for the note |
| `text` | Content of the note |
| `createdAt` | Date and time when the note was created |
| `updatedAt` | Date and time when the note was last modified |

---

# Application Features

## 1. Add Notes

Users can enter text and create a new note.

Every new note receives:

- Unique ID
- Note text
- Creation timestamp
- Update information

The new note is then stored in the notes collection.

---

## 2. Display Notes

All saved notes are displayed when the application loads.

The application retrieves previously stored notes from browser `localStorage`.

This ensures that the user does not lose existing notes after refreshing or reopening the page.

---

## 3. Edit Notes

Existing notes can be modified.

When a note is edited:

- Its text is updated
- Its `updatedAt` value is changed
- The modified note is saved back to `localStorage`

---

## 4. Delete Notes

Individual notes can be removed from the application.

After deletion, the updated notes collection is saved again so that the deleted note does not reappear after refreshing the page.

---

# Local Storage

The application uses browser **Local Storage** instead of a backend database.

`localStorage` stores data directly inside the user's browser.

JavaScript objects and arrays can be stored by converting them to JSON.

Example:

```javascript
localStorage.setItem("notes", JSON.stringify(notes));
```

The stored notes can be retrieved using:

```javascript
const notes =
    JSON.parse(localStorage.getItem("notes")) || [];
```

This provides persistence across browser refreshes.

---

# Application Flow

```text
User Opens Application
        │
        ▼
Load Notes from localStorage
        │
        ▼
Display Saved Notes
        │
        ├──────────────┐
        │              │
        ▼              ▼
    Add Note       Edit Note
        │              │
        └──────┬───────┘
               │
               ▼
        Update Notes Array
               │
               ▼
       Save to localStorage
               │
               ▼
        Render Notes Again

Delete Note
     │
     ▼
Remove from Array
     │
     ▼
Save Updated Data
     │
     ▼
Refresh Display
```

---

# Data Persistence

One of the main requirements of this assignment is that data must remain available after a page refresh.

This is achieved using:

```text
JavaScript
     ↓
JSON.stringify()
     ↓
localStorage
     ↓
Browser Refresh
     ↓
localStorage
     ↓
JSON.parse()
     ↓
Notes Restored
```

Therefore, the application does not lose saved notes when the page is refreshed.

---

# Stretch Features

The assignment also provides several optional features that can be implemented to extend the application:

- Mark notes as complete / incomplete
- Search and filter notes
- Add categories or tags
- Import notes from JSON
- Export notes as JSON
- Dark / Light mode toggle
- Save theme preference
- Drag and reorder notes

---

## Project Structure

```text
notes-app/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

> The exact filenames may vary depending on the implementation.

---

# How to Run

## Method 1 — Open Directly

Open:

```text
index.html
```

in a web browser.

## Method 2 — VS Code Live Server

1. Open the project folder in Visual Studio Code.
2. Open `index.html`.
3. Right-click the file.
4. Select **Open with Live Server**.
5. The Notes application will open in the browser.

---

# Testing the Application

### Test 1 — Add Note

Create a new note and verify that it appears on the page.

### Test 2 — Refresh

Refresh the browser.

The saved note should still be displayed.

### Test 3 — Edit

Edit an existing note and verify that the updated content is displayed.

### Test 4 — Delete

Delete a note and refresh the page.

The deleted note should not return.

### Test 5 — Multiple Notes

Create multiple notes and verify that each note is stored and displayed independently.

---

# Key Concepts Demonstrated

- HTML5
- CSS3
- JavaScript
- DOM Manipulation
- Event Handling
- JavaScript Objects
- JavaScript Arrays
- JSON
- `JSON.stringify()`
- `JSON.parse()`
- Browser `localStorage`
- Data Persistence
- CRUD-style Operations
- Dynamic User Interface
- Date and Time Handling

---

## Result

Successfully developed a functional **Notes / Todo application using HTML, CSS, and JavaScript**.

The application supports creating, displaying, editing, and deleting notes. Browser `localStorage` is used to persist the notes so that the saved data remains available after the page is refreshed.

---

**Kshitij Kumar**  
**SAP ID: 590011593**