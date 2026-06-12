let count = 6;
let size = 50;

const heading = document.getElementById("counter");

function updateCounter(){
    heading.textContent = "Counter: " + count;
}

function increase(){
    count++;
    updateCounter();
}

function decrease(){
    count--;
    updateCounter();
}

function increaseFive(){
    count += 5;
    updateCounter();
}

function decreaseFive(){
    count -= 5;
    updateCounter();
}

function changeColor(){
    const colors = [
        "red",
        "blue",
        "green",
        "purple",
        "orange",
        "brown"
    ];

    let random = Math.floor(Math.random() * colors.length);
    heading.style.color = colors[random];
}

function sizeIncrease(){
    size += 5;
    heading.style.fontSize = size + "px";
}

function sizeDecrease(){
    size -= 5;

    if(size < 20){
        size = 20;
    }

    heading.style.fontSize = size + "px";
}