let count = 0;
const incrementButton = document.getElementById('increment');
const decrementButton = document.getElementById('decrement');
const resetButton = document.getElementById('reset');
const countDisplay = document.getElementById('count');

incrementButton.onclick = function() {
    count++;
    countDisplay.textContent = count;
};

decrementButton.onclick = function() {
    if (count > 0) {
        count--;
        countDisplay.textContent = count;
    }
};

resetButton.onclick = function() {
    count = 0;
    countDisplay.textContent = count;
};