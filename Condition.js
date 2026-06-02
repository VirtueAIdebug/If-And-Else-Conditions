// 1.
const prompt = require("prompt-sync")()
let username = prompt("enter username");
let password = prompt("Fill in your secure pass!!");
if (username === "" || password === "") {
    console.log("Username and password cannot be empty");
} else if (username === "popoola" && password === "12345") {
    console.log("Login successful! Welcome back.");
} else {
    console.log("Invalid username or password");
}
// 2/
let score = prompt("Enter Score");
if (score >= 80 && score <= 100) {
    console.log("Grade: A");
} else if (score >= 70 && score < 80) {
    console.log("Grade: B");
} else if (score >= 60 && score < 70) {
    console.log("Grade: C");
} else if (score >= 50 && score < 60) {
    console.log("Grade: D");
} else if (score >= 0 && score < 50) {
    console.log("Grade: F");
} else {
    console.log("Invalid score! Please enter a value between 0 and 100.");
}