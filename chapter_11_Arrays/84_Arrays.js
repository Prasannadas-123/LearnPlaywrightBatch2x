//Creating an array using array literal
let browser = ["Chrome", "Firefox", "Safari"];

// Array constructor
let score = new Array(3);
score[0] = 10;
score[1] = 20;
score[2] = 30;
let score1 = new Array(10, 20, 30);
console.log(score1);
console.log(score);

let numbers = new Array(100, 200, 300, 400, 500); // Creates an array of length 5
console.log(numbers);

let test = Array.of(1, 2, 3, 4, 5); // Creates an array of length 5
console.log(test);

let characters = Array.from("Hello"); // Creates an array from a string
console.log(characters);

let arr1 = ["1234567890"];
console.log(arr1);