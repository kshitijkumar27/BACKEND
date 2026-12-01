const noteInput = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");
const notesList = document.getElementById("notesList");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const themeBtn = document.getElementById("themeBtn");
const exportBtn = document.getElementById("exportBtn");
const importInput = document.getElementById("importInput");

let currentFilter = "all";
let notes = [];

// =====================================
// GET / VIEW NOTES
// =====================================

async function getNotes() {
    try {
        const response = await fetch("/api/notes");

        if (!response.ok) {
            throw new Error("Could not load notes");
        }

        notes = await response.json();
    } catch (error) {
        console.error(error);
        alert("Could not load notes from server.");
        notes = [];
    }
}

// =====================================
// ADD NOTE
// =====================================

async function addNote() {
    const text = noteInput.value.trim();

    if (text === "") {
        alert("Please enter a note.");
        return;
    }

    try {
        const response = await fetch("/api/notes", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                text: text
            })
        });

        if (!response.ok) {
            throw new Error("Could not create note");
        }

        noteInput.value = "";

        await loadAndRender();
    } catch (error) {
        console.error(error);
        alert("Could not add note.");
    }
}

// =====================================
// DELETE NOTE
// =====================================

async function deleteNote(id) {
    const confirmDelete =
        confirm("Are you sure you want to delete this note?");

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch("/api/notes/" + id, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Could not delete note");
        }

        await loadAndRender();
    } catch (error) {
        console.error(error);
        alert("Could not delete note.");
    }
}

// =====================================
// EDIT NOTE
// =====================================

async function editNote(id) {
    const note = notes.find(function (note) {
        return note.id === id;
    });

    if (!note) {
        return;
    }

    const newText = prompt(
        "Edit your note:",
        note.text
    );

    if (newText === null) {
        return;
    }

    if (newText.trim() === "") {
        alert("Note cannot be empty.");
        return;
    }

    try {
        const response = await fetch("/api/notes/" + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                text: newText.trim()
            })
        });

        if (!response.ok) {
            throw new Error("Could not update note");
        }

        await loadAndRender();
    } catch (error) {
        console.error(error);
        alert("Could not edit note.");
    }
}

// =====================================
// COMPLETE / INCOMPLETE
// =====================================

async function toggleComplete(id) {
    const note = notes.find(function (note) {
        return note.id === id;
    });

    if (!note) {
        return;
    }

    try {
        const response = await fetch("/api/notes/" + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                completed: !note.completed
            })
        });

        if (!response.ok) {
            throw new Error("Could not update note");
        }

        await loadAndRender();
    } catch (error) {
        console.error(error);
        alert("Could not update note.");
    }
}

// =====================================
// RENDER NOTES
// =====================================

function renderNotes() {
    let filteredNotes = [...notes];

    const searchText =
        searchInput.value
            .toLowerCase()
            .trim();

    // SEARCH
    if (searchText !== "") {
        filteredNotes = filteredNotes.filter(function (note) {
            return note.text
                .toLowerCase()
                .includes(searchText);
        });
    }

    // FILTER
    if (currentFilter === "active") {
        filteredNotes = filteredNotes.filter(function (note) {
            return !note.completed;
        });
    }

    if (currentFilter === "completed") {
        filteredNotes = filteredNotes.filter(function (note) {
            return note.completed;
        });
    }

    // NO NOTES
    if (filteredNotes.length === 0) {
        notesList.innerHTML =
            '<div class="empty-message">No notes found.</div>';
        return;
    }

    notesList.innerHTML = "";

    filteredNotes.forEach(function (note) {
        const card = document.createElement("div");

        card.className = "note-card";

        if (note.completed) {
            card.classList.add("completed");
        }

        const createdDate =
            new Date(note.createdAt).toLocaleString();

        let dateText =
            "Created: " + createdDate;

        if (note.updatedAt) {
            const updatedDate =
                new Date(note.updatedAt).toLocaleString();

            dateText +=
                " | Updated: " + updatedDate;
        }

        const text =
            document.createElement("p");

        text.className = "note-text";
        text.textContent = note.text;

        const date =
            document.createElement("div");

        date.className = "note-date";
        date.textContent = dateText;

        const actions =
            document.createElement("div");

        actions.className = "note-actions";

        // COMPLETE BUTTON
        const completeBtn =
            document.createElement("button");

        completeBtn.className =
            "complete-btn";

        completeBtn.textContent =
            note.completed
                ? "Mark Incomplete"
                : "Complete";

        completeBtn.addEventListener(
            "click",
            function () {
                toggleComplete(note.id);
            }
        );

        // EDIT BUTTON
        const editBtn =
            document.createElement("button");

        editBtn.className = "edit-btn";
        editBtn.textContent = "Edit";

        editBtn.addEventListener(
            "click",
            function () {
                editNote(note.id);
            }
        );

        // DELETE BUTTON
        const deleteBtn =
            document.createElement("button");

        deleteBtn.className =
            "delete-btn";

        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener(
            "click",
            function () {
                deleteNote(note.id);
            }
        );

        actions.appendChild(completeBtn);
        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        card.appendChild(text);
        card.appendChild(date);
        card.appendChild(actions);

        notesList.appendChild(card);
    });
}

// =====================================
// LOAD FROM SERVER AND RENDER
// =====================================

async function loadAndRender() {
    await getNotes();
    renderNotes();
}

// =====================================
// FILTER BUTTONS
// =====================================

filterButtons.forEach(function (button) {
    button.addEventListener(
        "click",
        function () {
            currentFilter =
                button.dataset.filter;

            filterButtons.forEach(
                function (btn) {
                    btn.classList.remove(
                        "active"
                    );
                }
            );

            button.classList.add("active");

            renderNotes();
        }
    );
});

// =====================================
// SEARCH
// =====================================

searchInput.addEventListener(
    "input",
    renderNotes
);

// =====================================
// ADD BUTTON
// =====================================

addBtn.addEventListener(
    "click",
    addNote
);

noteInput.addEventListener(
    "keydown",
    function (event) {
        if (event.key === "Enter") {
            addNote();
        }
    }
);

// =====================================
// DARK MODE
// =====================================

function loadTheme() {
    const theme =
        localStorage.getItem("theme");

    if (theme === "dark") {
        document.body.classList.add(
            "dark"
        );

        themeBtn.textContent =
            "☀️ Light Mode";
    }
}

themeBtn.addEventListener(
    "click",
    function () {
        document.body.classList.toggle(
            "dark"
        );

        if (
            document.body.classList.contains(
                "dark"
            )
        ) {
            localStorage.setItem(
                "theme",
                "dark"
            );

            themeBtn.textContent =
                "☀️ Light Mode";
        } else {
            localStorage.setItem(
                "theme",
                "light"
            );

            themeBtn.textContent =
                "🌙 Dark Mode";
        }
    }
);

// =====================================
// EXPORT JSON
// =====================================

exportBtn.addEventListener(
    "click",
    function () {
        const data =
            JSON.stringify(
                notes,
                null,
                2
            );

        const blob =
            new Blob(
                [data],
                {
                    type:
                        "application/json"
                }
            );

        const url =
            URL.createObjectURL(blob);

        const link =
            document.createElement("a");

        link.href = url;

        link.download =
            "my-notes.json";

        link.click();

        URL.revokeObjectURL(url);
    }
);

// =====================================
// IMPORT JSON
// =====================================

importInput.addEventListener(
    "change",
    function (event) {
        const file =
            event.target.files[0];

        if (!file) {
            return;
        }

        const reader =
            new FileReader();

        reader.onload =
            async function (event) {
                try {
                    const importedNotes =
                        JSON.parse(
                            event.target.result
                        );

                    if (
                        !Array.isArray(
                            importedNotes
                        )
                    ) {
                        throw new Error(
                            "Invalid file"
                        );
                    }

                    // Import notes one by one
                    for (const importedNote of importedNotes) {
                        if (
                            importedNote.text &&
                            importedNote.text.trim() !== ""
                        ) {
                            await fetch(
                                "/api/notes",
                                {
                                    method: "POST",
                                    headers: {
                                        "Content-Type":
                                            "application/json"
                                    },
                                    body: JSON.stringify({
                                        text:
                                            importedNote.text
                                    })
                                }
                            );
                        }
                    }

                    await loadAndRender();

                    alert(
                        "Notes imported successfully!"
                    );
                } catch (error) {
                    alert(
                        "Invalid JSON file."
                    );
                }

                importInput.value = "";
            };

        reader.readAsText(file);
    }
);

// =====================================
// START APPLICATION
// =====================================

loadTheme();
loadAndRender();