// ---------------- Part 1: Variables & Conditionals ----------------
let userName = "Naomi";  // variable declaration
let isLoggedIn = true;

if (isLoggedIn) {
  console.log("Welcome, " + userName);
} else {
  console.log("Please log in");
}

// ---------------- Part 2: Custom Functions ----------------
// Function 1: Check if a number is even or odd
function checkEvenOdd(num) {
  if (num % 2 === 0) {
    return num + " is Even";
  } else {
    return num + " is Odd";
  }
}

// Function 2: Generate a list of numbers
function generateList(limit) {
  let listItems = "";
  for (let i = 1; i <= limit; i++) {
    listItems += `<li>Item ${i}</li>`;
  }
  return listItems;
}

// ---------------- Part 3: Loops ----------------
// Example 1: For loop
for (let i = 1; i <= 5; i++) {
  console.log("For Loop Count: " + i);
}

// Example 2: While loop
let j = 1;
while (j <= 3) {
  console.log("While Loop Count: " + j);
  j++;
}

// ---------------- Part 4: DOM Interactions ----------------
document.getElementById("checkBtn").addEventListener("click", function() {
  // Get input value
  let num = document.getElementById("numberInput").value;

  // 1. Update text content
  document.getElementById("output").textContent = checkEvenOdd(num);

  // 2. Change style
  document.getElementById("output").style.color = "blue";

  // 3. Insert new list items dynamically
  document.getElementById("list").innerHTML = generateList(num);
});
