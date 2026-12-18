let arr = [10, 20, 30, 40]; // Array with numbers
console.log(arr); // Output: [10, 20, 30, 40]

// Adding elements to the end of the array
arr.push(50);
console.log(arr); // Output: [10, 20, 30, 40, 50]

// Removing the last element from the array
arr.pop();
console.log(arr); // Output: [10, 20, 30, 40]

// Adding elements to the beginning of the array
arr.unshift(5);
console.log(arr); // Output: [5, 10, 20, 30, 40]

// Removing the first element from the array
arr.shift();
console.log(arr); // Output: [10, 20, 30, 40]       

arr.push(70,80);
console.log(arr); // Output: [10, 20, 30, 40, 10, 20]