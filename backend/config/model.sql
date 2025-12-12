CREATE DATABASE IF NOT EXISTS ordering_app_db;

use ordering_app_db;

-- Drop tables if they exist
DROP TABLE IF EXISTS divisions;
DROP TABLE IF EXISTS corners;
DROP TABLE IF EXISTS menu;
DROP TABLE IF EXISTS ingredients;
DROP TABLE IF EXISTS foods_ingredients;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS admins;

-- Create divisions table
CREATE TABLE divisions (
    division_id   BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    division_name VARCHAR(255) DEFAULT NULL,
    PRIMARY KEY (division_id),
    UNIQUE (division_name)
);

-- Create corners table
CREATE TABLE corners (
    corner_id        BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    division_id      BIGINT UNSIGNED NOT NULL,
    corner_name      VARCHAR(255) DEFAULT NULL,
    PRIMARY KEY (corner_id),
    UNIQUE (corner_name)
);

-- Create menu table
CREATE TABLE menu (
    item_id        BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    corner_id      BIGINT UNSIGNED NOT NULL,
    division_id    BIGINT UNSIGNED NOT NULL,
    item_name      VARCHAR(255) DEFAULT NULL,
    price          DECIMAL(10, 2) DEFAULT NULL,
    item_image_url VARCHAR(2083) DEFAULT NULL,
    PRIMARY KEY (item_id),
    UNIQUE (item_name)
);

-- Create ingredients table
CREATE TABLE ingredients (
    ingredient_id   BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    ingredient_name VARCHAR(255) DEFAULT NULL,
    PRIMARY KEY (ingredient_id),
    UNIQUE (ingredient_name)
);

-- Create foods_ingredients table
CREATE TABLE foods_ingredients (
    food_id       BIGINT UNSIGNED NOT NULL,
    ingredient_id BIGINT UNSIGNED NOT NULL,
    PRIMARY KEY (food_id, ingredient_id)
);

-- Create orders table
CREATE TABLE orders (
    order_id     BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    item_id      BIGINT UNSIGNED NOT NULL,
    amount       BIGINT UNSIGNED DEFAULT NULL,
    unit_price   DECIMAL(10, 2),
    total_price  DECIMAL(20, 2) GENERATED ALWAYS AS (amount * unit_price),
    table_no     INT DEFAULT NULL,
    PRIMARY KEY (order_id)
);

-- Create admins table
CREATE TABLE admins (
    admin_id  BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    admin_name VARCHAR(255) NOT NULL,
    admin_password  VARCHAR(255) NOT NULL,
    PRIMARY KEY (admin_id),
    UNIQUE (admin_password)
);
