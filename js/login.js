document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(user =>
        user.email === email && user.password === password
    );

    if (!validUser) {
        alert("Invalid email or password!");
        return;
    }

    localStorage.setItem("currentUser", JSON.stringify(validUser));
    window.location.href = "dashboard.html";
});


// GOOGLE BUTTON
document.querySelector(".google-btn").addEventListener("click", function () {
    window.location.href = "https://accounts.google.com/";
});