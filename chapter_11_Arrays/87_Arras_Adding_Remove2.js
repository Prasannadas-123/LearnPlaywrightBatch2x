let arr = [10, 20, 30, 40]; // Array with numbers
//length = 4, Index - 0, 1, 2, 3
console.log(arr[0]);
console.log(arr[1]);
console.log(arr[2]);

arr.push (50, 60 , 70); // Adding an element at the end of the array
console.log(arr); // Output: [10, 20, 30, 40, 50, 60, 70]

//splice() method is used to add or remove elements from an array at a specific index
arr.splice(2, 0, 25); // Adding an element at index 2
console.log(arr); // Output: [10, 20, 25, 30, 40, 50, 60, 70]

arr.splice(4, 1, 99); // Removing an element at index 4
console.log(arr); // Output: [10, 20, 25, 30, 50, 60, 70]   

arr.splice(2, 1, 99);
console.log(arr); // Output: [10, 20, 99, 30, 50, 60, 70]   

arr.splice(111, 222, 101, 201);
console.log(arr); // Output: [10, 10, 20, 30, 50, 60, 70]