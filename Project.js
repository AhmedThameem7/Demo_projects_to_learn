console.log("--- Initializing Inventory System ---");
const inventory = [
    { name: "Laptop", price: 800 },
    { name: "Mouse", price: 25 }
];
const productName = prompt("Enter the new product name:");
const productPrice = Number(prompt("Enter the product price:"));
if (
    productName === null ||
    productName.trim() === "" ||
    !Number.isFinite(productPrice) ||
    productPrice <= 0
) {
    console.log("Invalid product details. Product was not added.");
} else {
    inventory.push({
        name: productName.trim(),
        price: productPrice
    });
}
function getCategory(price) {
    if (price < 50) {
        return "Budget";
    } else if (price < 200) {
        return "Standard";
    } else {
        return "Premium";
    }
}
const calculateTotal = (items) => {
    let total = 0;
    items.forEach(item => {
        total += item.price;
    });
    return total;
};
function calculateAfterTax(amount, taxRate = 0) {
    return amount + amount * taxRate / 100;
}
const applyDiscount = (amount, discountRate = 0) => {
    return amount - amount * discountRate / 100;
};
console.log("\n--- Processing Inventory Roster (forEach) ---");
inventory.forEach(item => {
    const category = getCategory(item.price);
    console.log(
        `* Item: ${item.name} ($${item.price}) -> Category: ${category}`
    );
});
console.log("\n--- Financial Analytics ---");
const totalValue = calculateTotal(inventory);
console.log("Total Inventory Value: $" + totalValue);
const affordableItems = inventory.filter(item => item.price < 200);
const affordableNames = affordableItems.map(item => item.name);
console.log("Filtered Affordable Items (Under $200):", affordableNames);
const formattedReport = inventory.map(
    item => `${item.name.toUpperCase()}: $${item.price}`
);
console.log("Formatted Report List:", formattedReport);
console.log("Inventory Value with 10% Tax:", calculateAfterTax(totalValue, 10));
console.log("Inventory Value with 5% Discount:", applyDiscount(totalValue, 5));
