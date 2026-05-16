document.addEventListener("DOMContentLoaded", function () {

    const user = JSON.parse(localStorage.getItem("currentUser"));

    if (!user) {
        window.location.href = "index.html";
        return;
    }

    const notes = JSON.parse(localStorage.getItem("notes")) || [];
    const notesGrid = document.getElementById("notesGrid");

    if (notes.length === 0) {
        notesGrid.innerHTML = "<p>No notes uploaded yet.</p>";
        return;
    }

   notes.forEach(note => {

    const card = document.createElement("div");
    card.className = "note-card";

    card.innerHTML = `
        <h3>${note.title}</h3>
        <p>${note.description}</p>
        <p class="meta">Subject: ${note.subject}</p>
        <p class="meta">Uploaded by: ${note.uploadedBy}</p>
        <p class="rating">⭐ ${note.rating}</p>
    `;

    // ✅ VIEW BUTTON (NEW)
    const viewBtn = document.createElement("button");
    viewBtn.innerText = "View File";
    viewBtn.className = "view-btn";

    viewBtn.addEventListener("click", function () {

        recordFileView(note.id);  // 🔥 Track file view

        alert("Opening file: " + note.file); 
        // If later using real files:
        // window.open(note.file);
    });

    card.appendChild(viewBtn);

    // Show delete button only if user uploaded it
    if (note.uploaderEmail === user.email) {

        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function () {
            deleteNote(note.id);
        });

        card.appendChild(deleteBtn);
    }

    notesGrid.appendChild(card);
});

});

function deleteNote(id) {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    notes = notes.filter(note => note.id !== id);

    localStorage.setItem("notes", JSON.stringify(notes));

    location.reload();
}

function navigate(page) {
    window.location.href = page;
}

function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}
function recordFileView(noteId) {

    let users = JSON.parse(localStorage.getItem("users")) || [];
    let currentUser = JSON.parse(localStorage.getItem("currentUser"));

    const user = users.find(u => u.email === currentUser.email);

    if (!user.viewedFiles) user.viewedFiles = [];

    if (!user.viewedFiles.includes(noteId)) {
        user.viewedFiles.push(noteId);
    }

    localStorage.setItem("users", JSON.stringify(users));
}