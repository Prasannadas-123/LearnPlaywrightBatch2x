let statuses = ["Active", "Inactive", "Pending"]; // Array with strings
//length = 3, Index - 0, 1, 2

console.log(statuses[0]);
console.log(statuses[1]);
console.log(statuses[2]);

console.log(statuses.at[-1]); // Output: 3
console.log(statuses.at[-2]); // Output: 2
console.log(statuses.at[-3]); // Output: 1

//modifying the array
statuses[0] = "Enabled";
statuses[1] = "Disabled";
statuses[2] = "Waiting";

console.log(statuses[0]);
console.log(statuses[1]);
console.log(statuses[2]);