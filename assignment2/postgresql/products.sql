-- Task 1: Create products table

CREATE TABLE products (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price NUMERIC(10,2) NOT NULL,
    attributes JSONB
);



-- Task 2: Insert 5 products across 3 categories

INSERT INTO products (name, category, price, attributes) VALUES
('Clean Code', 'book', 499.00,
 '{"author": "Robert C. Martin", "pages": 464}'),

('Atomic Habits', 'book', 399.00,
 '{"author": "James Clear", "pages": 320}'),

('Dell Inspiron', 'laptop', 55000.00,
 '{"ram_gb": 16, "cpu": "Intel Core i5"}'),

('HP Pavilion', 'laptop', 68000.00,
 '{"ram_gb": 8, "cpu": "Intel Core i7"}'),

('Wireless Mouse', 'accessory', 1299.00,
 '{"color": "black", "wireless": true}');

 


 -- Books with more than 400 pages

SELECT name, attributes ->> 'author' AS author
FROM products
WHERE category = 'book'
  AND (attributes ->> 'pages')::int > 400;


  -- Laptops with at least 16GB RAM

SELECT name, attributes ->> 'cpu' AS cpu
FROM products
WHERE category = 'laptop'
  AND (attributes ->> 'ram_gb')::int >= 16;



  -- Wireless accessories

SELECT name, attributes ->> 'color' AS color
FROM products
WHERE category = 'accessory'
  AND (attributes ->> 'wireless')::boolean = true;


  -- Task 4: Containment query

SELECT name
FROM products
WHERE attributes @> '{"wireless": true}';



-- Task 5: Update JSONB without altering the table

UPDATE products
SET attributes = attributes || '{"discount_pct": 10}'
WHERE name = 'Wireless Mouse';



-- Task 6: Before creating index

EXPLAIN ANALYZE
SELECT name
FROM products
WHERE attributes @> '{"wireless": true}';


CREATE INDEX idx_products_attributes
ON products USING GIN (attributes);


EXPLAIN ANALYZE
SELECT name
FROM products
WHERE attributes @> '{"wireless": true}';