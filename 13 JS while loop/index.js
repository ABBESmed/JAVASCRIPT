let loggedIn = false;
let username = "admin";
let password = "password123";

while(loggedIn === false) {
    let inputUsername = prompt("Enter your username:");
    let inputPassword = prompt("Enter your password:");
    if(inputUsername === username && inputPassword === password) {
        loggedIn = true;
        alert("Login successful!");
    } else {
        alert("Invalid username or password. Please try again.");
    }
}