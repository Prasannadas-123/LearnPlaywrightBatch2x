let results = ["pass", "fail", "pass", "error", "fail"];

// Find the index of the first occurrence of "passed"
results.indexOf("fail"); // returns 1
results.indexOf("skip"); // returns -1

//lastindexOf() is similar to indexOf(), but it returns the index of the last occurrence of a specified value in an array. If the value is not found, it returns -1.
results.lastIndexOf("console.error();"); // returns 3
results.lastIndexOf("skip"); // returns -1

///find - returns the value of the first element in an array that satisfies the provided testing function. Otherwise undefined is returned.
let numbers = [1, 2, 3, 4, 5];
let found = numbers.find(function (element) {
  return element > 3;
});
console.log(found); // returns 4

//findIndex() is similar to find(), but it returns the index of the first element in an array that satisfies the provided testing function. Otherwise -1 is returned.
let foundIndex = numbers.findIndex(function (element) {
  return element > 3;
});
console.log(foundIndex); // returns 3   

let foundIndex2 = numbers.findIndex(function (element) {
  return element > 5;
});
console.log(foundIndex2); // returns -1 
