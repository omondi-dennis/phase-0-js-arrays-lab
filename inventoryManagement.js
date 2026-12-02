// Create an array to store the product names
const products = ["Laptop", "Phone", "Headphones", "Monitor"];

// Display the first product in the inventory
function logFirstProduct() {
  console.log(products[0]);
}

// Add a new product to the inventory
function addProduct(productName) {
  products.push(productName);
}

// Update the name of a product using its position
function updateProductName(position, newName) {
  products[position] = newName;
}

// Remove the last product from the inventory
function removeLastProduct() {
  products.pop();
}

// Export the necessary parts for testing
module.exports = {
  logFirstProduct: typeof logFirstProduct !== 'undefined' ? logFirstProduct : undefined,
  addProduct: typeof addProduct !== 'undefined' ? addProduct : undefined,
  updateProductName: typeof updateProductName !== 'undefined' ? updateProductName : undefined,
  removeLastProduct: typeof removeLastProduct !== 'undefined' ? removeLastProduct : undefined,
  products
};