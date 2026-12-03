let result;
document.getElementById("generateBtn").onclick = function(){
    result = Math.floor(Math.random() * (100 - 50)) + 50;
    document.getElementById("result").textContent = result;
}