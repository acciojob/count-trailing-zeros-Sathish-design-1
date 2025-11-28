function trailingZeros(n) {
    let count = 0;
    while (n >= 5) {
        n = Math.floor(n / 5);
        count += n;
    }
    return count;
}

// Get input from the user
let number = parseInt(prompt("Enter a positive integer:"));
if (number >= 0) {
    let result = trailingZeros(number);
    alert("Number of trailing zeros in " + number + "! is: " + result);
} else {
    alert("Please enter a non-negative integer.");
}