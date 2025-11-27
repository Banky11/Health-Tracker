const c1 = document.getElementById("calories");
let calories = 0;


function updateCalories(){
    calories = calories + 100;
    c1.innerText = calories;
    updateTotal();
}

const c2 = document.getElementById("water");
let water = 0;

function updateWater(){
    water +=  1;
    c2.innerText = water;
    updateTotal();
}

const c3 = document.getElementById("exercise");
let exercise = 0;

function updateExercise(){
    exercise = exercise + 10;
    c3.innerText = exercise;
    updateTotal();
}

function updateExercise2(){
    if (exercise > 0)   {
    exercise -=  10;
    c3.innerText = exercise;
    updateTotal();
    }
}

let totalScore = document.getElementById("SubTotal");
function updateTotal() {
let total = calories + water + exercise;
totalScore.innerText = total;
}


function resetAll() {
    calories = 0;
    water = 0;
    exercise = 0;

    c1.innerText = 0;
    c2.innerText = 0;
    c3.innerText = 0;
    updateTotal();
}

