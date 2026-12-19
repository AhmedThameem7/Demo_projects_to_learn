const subtotal = Number(prompt("Enter the bill amount:"));
const tipPercentage = Number(prompt("Enter the tip percentage:"));
const tip = subtotal * tipPercentage / 100;
let total = subtotal;
total += tip;
console.log(`Subtotal: $${subtotal}`);
console.log(`Tip Percentage: ${tipPercentage}%`);
console.log(`Calculated Tip: $${tip}`);
console.log(`Total Amount to Pay: $${total}`);
