const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Local: docker-data/
// Docker: /app/data (set through DATA_DIR)
const DATA_DIR =
    process.env.DATA_DIR || path.join(__dirname, "docker-data");

const DATA_FILE = path.join(DATA_DIR, "notes.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Create data directory/file if they don't exist
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, "[]");
}

function readNotes() {
    try {
        return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    } catch (error) {
        return [];
    }
}

function saveNotes(notes) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(notes, null, 2));
}

// VIEW notes
app.get("/api/notes", (req, res) => {
    res.json(readNotes());
});

// CREATE note
app.post("/api/notes", (req, res) => {
    const notes = readNotes();

    const note = {
        id: Date.now(),
        text: req.body.text,
        completed: false,
        createdAt: new Date().toISOString(),
        updatedAt: null
    };

    notes.push(note);
    saveNotes(notes);

    res.status(201).json(note);
});

// UPDATE note
app.put("/api/notes/:id", (req, res) => {
    const notes = readNotes();
    const id = Number(req.params.id);

    const index = notes.findIndex(note => note.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "Note not found" });
    }

    notes[index] = {
        ...notes[index],
        ...req.body,
        id: notes[index].id,
        updatedAt: new Date().toISOString()
    };

    saveNotes(notes);
    res.json(notes[index]);
});

// DELETE note
app.delete("/api/notes/:id", (req, res) => {
    const notes = readNotes();
    const id = Number(req.params.id);

    const filteredNotes = notes.filter(note => note.id !== id);

    if (filteredNotes.length === notes.length) {
        return res.status(404).json({ error: "Note not found" });
    }

    saveNotes(filteredNotes);

    res.json({ message: "Note deleted successfully" });
});

// Health check
app.get("/health", (req, res) => {
    res.json({ status: "healthy" });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Notes app running on http://0.0.0.0:${PORT}`);
});