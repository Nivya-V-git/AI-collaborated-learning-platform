document.addEventListener("DOMContentLoaded", function () {

    const user = JSON.parse(localStorage.getItem("currentUser"));

    if (!user) {
        window.location.href = "index.html";
        return;
    }

    /* =========================
       WELCOME + PROFILE NAME
    ========================== */
    const welcomeUser = document.getElementById("welcomeUser");
    if (welcomeUser) {
        welcomeUser.innerText = "Welcome, " + user.name;
    }

    const profileName = document.getElementById("profileName");
    if (profileName) {
        profileName.innerText = user.name;
    }

    /* =========================
       LOAD RECENT NOTES
    ========================== */
    const notes = JSON.parse(localStorage.getItem("notes")) || [];
    const dashboardNotes = document.getElementById("dashboardNotes");

    if (dashboardNotes) {

        dashboardNotes.innerHTML = "";

        if (notes.length === 0) {
            dashboardNotes.innerHTML = "<p>No notes uploaded yet.</p>";
        } else {

            // Show last 3 uploaded notes
            notes.slice(-3).reverse().forEach(note => {

                const card = document.createElement("div");
                card.className = "note-card";

                card.innerHTML = `
                    <h3>${note.title}</h3>
                    <p>${note.description}</p>
                    <p class="meta">Subject: ${note.subject}</p>
                    <p class="meta">Uploaded by: ${note.uploadedBy}</p>
                    <p class="rating">⭐ ${note.rating || 0}</p>
                `;

                dashboardNotes.appendChild(card);
            });
        }
    }

    /* =========================
       SETTINGS PANEL
    ========================== */
    const settingsBtn = document.getElementById("settingsBtn");
    const settingsPanel = document.getElementById("settingsPanel");
    const closeSettingsBtn = document.getElementById("closeSettingsBtn");

    if (settingsBtn && settingsPanel) {
        settingsBtn.addEventListener("click", function () {
            settingsPanel.classList.add("active");
        });
    }

    if (closeSettingsBtn && settingsPanel) {
        closeSettingsBtn.addEventListener("click", function () {
            settingsPanel.classList.remove("active");
        });
    }

    /* =========================
       LOGOUT
    ========================== */
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            localStorage.removeItem("currentUser");
            window.location.href = "index.html";
        });
    }

    /* =========================
       AI PANEL
    ========================== */
    const aiBtn = document.getElementById("aiAssistant");
    const aiPanel = document.getElementById("aiPanel");
    const closeAi = document.getElementById("closeAi");

    if (aiBtn && aiPanel) {
        aiBtn.addEventListener("click", function () {
            aiPanel.classList.add("active");
        });
    }

    if (closeAi && aiPanel) {
        closeAi.addEventListener("click", function () {
            aiPanel.classList.remove("active");
        });
    }

});

/* =========================
   NAVIGATION
========================= */
function navigate(page) {
    window.location.href = page;
}
