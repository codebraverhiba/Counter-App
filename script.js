let counter = 0;
const display = document.getElementById("count");

function increaseFunc() {
    counter++;
    display.innerHTML = counter;
}

function decreaseFunc() {
    counter--;
    display.innerHTML = counter;
}

function resetFunc() {
    counter = 0;
    display.innerHTML = counter;
}
