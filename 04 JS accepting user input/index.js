/*let username = window.prompt("Please enter your name:"); // Prompting the user to enter their name
console.log(`Your username is: ${username}`); // Logging the entered username to the console
*/
let username;

document.getElementById(`submit`).onclick = function(){
    username = document.getElementById(`username`).value;
    document.getElementById(`welc`).textContent = `Hello, ${username}!`;
}