document.addEventListener("DOMContentLoaded", function () {

    /* ================= REGISTER ================= */

   /* ================= REGISTER ================= */

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const department = document.getElementById("department").value;
        const year = document.getElementById("year").value;
        const password = document.getElementById("password").value;
        const error = document.getElementById("registerError");

        if (name.length < 3) {
            error.textContent = "Name must be at least 3 characters.";
            return;
        }

        const user = {
            name,
            email,
            department,
            year,
            password
        };

        localStorage.setItem("user", JSON.stringify(user));

        window.location.href = "dashboard.html";
    });
}

    /* ================= LOGIN ================= */

    /* ================= LOGIN ================= */

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const error = document.getElementById("loginError");

        const storedUser = JSON.parse(localStorage.getItem("user"));

        if (!storedUser) {
            error.textContent = "No account found. Please register.";
            return;
        }

        if (email === storedUser.email && password === storedUser.password) {
            window.location.href = "dashboard.html";
        } else {
            error.textContent = "Invalid email or password.";
        }
    });
}


    /* ================= DASHBOARD PROTECTION ================= */

    if (window.location.pathname.includes("dashboard.html")) {
        const user = localStorage.getItem("user");

        if (!user) {
            window.location.href = "index.html";
        }
    }


    /* ================= LOGOUT ================= */

    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            localStorage.removeItem("user");
            window.location.href = "index.html";
        });
    }


    /* ================= NOTES SYSTEM ================= */

    if (window.location.pathname.includes("dashboard.html")) {

        const uploadBtn = document.getElementById("uploadNoteBtn");
        const notesContainer = document.getElementById("notesContainer");

        loadNotes();

        if (uploadBtn) {
            uploadBtn.addEventListener("click", function () {

                const title = document.getElementById("noteTitle").value;
                const content = document.getElementById("noteContent").value;

                if (title === "" || content === "") {
                    alert("Please fill all fields");
                    return;
                }

                const notes = JSON.parse(localStorage.getItem("notes")) || [];

                notes.push({ title, content });

                localStorage.setItem("notes", JSON.stringify(notes));

                document.getElementById("noteTitle").value = "";
                document.getElementById("noteContent").value = "";

                loadNotes();
            });
        }

        function loadNotes() {
            const notes = JSON.parse(localStorage.getItem("notes")) || [];
            notesContainer.innerHTML = "";

            notes.forEach((note, index) => {
                const noteDiv = document.createElement("div");
                noteDiv.innerHTML = `
                    <h3>${note.title}</h3>
                    <p>${note.content}</p>
                    <button onclick="deleteNote(${index})">Delete</button>
                    <hr>
                `;
                notesContainer.appendChild(noteDiv);
            });
        }

        window.deleteNote = function (index) {
            const notes = JSON.parse(localStorage.getItem("notes")) || [];
            notes.splice(index, 1);
            localStorage.setItem("notes", JSON.stringify(notes));
            loadNotes();
        };
    }

});