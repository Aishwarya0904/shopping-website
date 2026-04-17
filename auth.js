function signup() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (!user || !pass) {
        alert("Fill all fields");
        return;
    }

    localStorage.setItem(user, pass);
    alert("Account created!");
}

function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (localStorage.getItem(user) === pass) {
        localStorage.setItem("loggedInUser", user);
        window.location.href = "index.html";
    } else {
        alert("Wrong username or password");
    }
}