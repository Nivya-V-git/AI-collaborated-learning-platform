document.addEventListener("DOMContentLoaded", function () {

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const notes = JSON.parse(localStorage.getItem("notes")) || [];

    const user = users.find(u => u.email === currentUser.email);

    if (!user) return;

    // ---- TIME SPENT ----
    const timeSpent = user.timeSpent || 0;
    document.getElementById("timeSpent").innerText = timeSpent + " minutes";

    // ---- SCORE SYSTEM ----
    // Example: 1 minute = 2 points
    const score = timeSpent * 2;
    document.getElementById("score").innerText = score + " points";

    // ---- VIEWED FILES HISTORY ----
    const viewedList = document.getElementById("viewedFilesList");

    if (!user.viewedFiles || user.viewedFiles.length === 0) {
        viewedList.innerHTML = "<li>No files viewed yet.</li>";
        return;
    }

    user.viewedFiles.forEach(id => {

        const note = notes.find(n => n.id === id);

        if (note) {
            const li = document.createElement("li");
            li.innerText = note.title;
            viewedList.appendChild(li);
        }
    });

});