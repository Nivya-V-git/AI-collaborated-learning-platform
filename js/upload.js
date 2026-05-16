document.addEventListener("DOMContentLoaded", function () {

    const user = JSON.parse(localStorage.getItem("currentUser"));

    if (!user) {
        window.location.href = "index.html";
        return;
    }

    document.getElementById("uploadForm").addEventListener("submit", function (e) {
        e.preventDefault();

        const title = document.getElementById("title").value.trim();
        const description = document.getElementById("description").value.trim();
        const subject = document.getElementById("subject").value;
        const fileInput = document.getElementById("file");

        const fileName = fileInput.files[0].name;

        const note = {
            id: Date.now(),
            title: title,
            description: description,
            subject: subject,
            file: fileName,
            uploadedBy: user.name,
            uploaderEmail: user.email,
            rating: 0
        };

        let notes = JSON.parse(localStorage.getItem("notes")) || [];
        notes.push(note);

        localStorage.setItem("notes", JSON.stringify(notes));

        alert("Note uploaded successfully!");
        // Initialize discussion for this note
        let fileDiscussions = JSON.parse(localStorage.getItem("fileDiscussions")) || [];
        fileDiscussions.push({
            noteId: note.id,
            questions: []
        });

        localStorage.setItem("fileDiscussions", JSON.stringify(fileDiscussions));


        window.location.href = "view-notes.html";
    });

});

function navigate(page) {
    window.location.href = page;
}

function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}