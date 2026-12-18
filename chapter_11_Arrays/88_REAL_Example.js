let brwser = ["Chrome", "Firefox", "Edge", "Safari"]; // Array with strings
//length = 4, Index - 0, 1, 2, 3

console.log(brwser[0]);
console.log(brwser[1]);
console.log(brwser[2]);
console.log(brwser[3]);

console.log(brwser.at[-1]); // Output: Safari
console.log(brwser.at[-2]); // Output: Edge
console.log(brwser.at[-3]); // Output: Firefox
console.log(brwser.at[-4]); // Output: Chrome

//modifying the array
brwser[0] = "Brave";
brwser[1] = "Opera";
brwser[2] = "Vivaldi";
brwser[3] = "Tor";

console.log(brwser[0]);
console.log(brwser[1]);
console.log(brwser[2]);
console.log(brwser[3]);


let browser1 = ["Chrome", "Firefox", "Edge", "Safari"];
console.log(browser1.length); // Output: 4
console.log(browser1);

let removed = browser1.shift(); // Removing the first element from the array
console.log(browser1);

for (let i = 0; i < browser1.length; i++) {
    console.log(browser1[i]);    
    if (browser1[i] === "Opera") {
            console.log("Opera is removed from the array");

    }
}