let x; 
x = 100;
console.log(x);
let y = 2000;
console.log(y);
let age = 28;
console.log(`You are ${age} years old.`);
let price = 99.99;
console.log(price);
let firstName = "Mohammed";
console.log(`Your first name is ${firstName}.`);
console.log(typeof firstName);
let isLoggedIn = true;
console.log(isLoggedIn);
console.log(typeof isLoggedIn);

document.getElementById(`p1`).textContent = `You are ${age} years old.`;
document.getElementById(`p2`).textContent = `Your first name is ${firstName}.`;
document.getElementById(`p3`).textContent = `The user is logged in: ${isLoggedIn}.`;

