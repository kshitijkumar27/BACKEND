// Task 7: MongoDB Comparison

use('assignment2');

// Clear old products so the file can be run again safely
db.products.deleteMany({});

// Insert the same 5 products as PostgreSQL
db.products.insertMany([
    {
        name: "Clean Code",
        category: "book",
        price: 499.00,
        attributes: {
            author: "Robert C. Martin",
            pages: 464
        }
    },
    {
        name: "Atomic Habits",
        category: "book",
        price: 399.00,
        attributes: {
            author: "James Clear",
            pages: 320
        }
    },
    {
        name: "Dell Inspiron",
        category: "laptop",
        price: 55000.00,
        attributes: {
            ram_gb: 16,
            cpu: "Intel Core i5"
        }
    },
    {
        name: "HP Pavilion",
        category: "laptop",
        price: 68000.00,
        attributes: {
            ram_gb: 8,
            cpu: "Intel Core i7"
        }
    },
    {
        name: "Wireless Mouse",
        category: "accessory",
        price: 1299.00,
        attributes: {
            color: "black",
            wireless: true
        }
    }
]);

// Query 1: Books with more than 400 pages
db.products.find({
    category: "book",
    "attributes.pages": { $gt: 400 }
});

// Query 2: Laptops with at least 16 GB RAM
db.products.find({
    category: "laptop",
    "attributes.ram_gb": { $gte: 16 }
});

// Query 3: Wireless accessories
db.products.find({
    category: "accessory",
    "attributes.wireless": true
});