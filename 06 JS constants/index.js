const PI = 3.14159;
let r;
let c;
/*r = Number(window.prompt("Enter the radius of the circle:"));
c = 2 * PI * r;
window.alert(`The circumference of the circle is: ${c}`);*/
document.getElementById("calculate").onclick = function() {
    r = Number(document.getElementById("radius").value);
    c = 2 * PI * r;
    document.getElementById("result").textContent = `The circumference of the circle is: ${c}`;
}