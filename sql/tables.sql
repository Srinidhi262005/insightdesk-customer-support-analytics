-- ==========================================
-- SPRINT 5: TABLES CREATION DDL SCRIPT
-- Project: InsightDesk Support Analytics
-- Engineer: Senior Database Engineer
-- ==========================================

USE insightdesk_warehouse;

-- Disable foreign key checks to allow clean table re-creation
SET FOREIGN_KEY_CHECKS = 0;

-- Drop tables if they exist to ensure idempotency
DROP TABLE IF EXISTS tickets;
DROP TABLE IF EXISTS customers;
DROP TABLE IF EXISTS agents;
DROP TABLE IF EXISTS support_channels;
DROP TABLE IF EXISTS ticket_categories;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS regions;

-- Re-enable foreign key checks
SET FOREIGN_KEY_CHECKS = 1;

-- ==========================================
-- 1. DIMENSION TABLE: regions
-- ==========================================
CREATE TABLE regions (
    region_id INT AUTO_INCREMENT,
    region_name VARCHAR(50) NOT NULL,
    cities TEXT NOT NULL,
    PRIMARY KEY (region_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ==========================================
-- 2. DIMENSION TABLE: products
-- ==========================================
CREATE TABLE products (
    product_id INT AUTO_INCREMENT,
    product_name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    PRIMARY KEY (product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ==========================================
-- 3. DIMENSION TABLE: ticket_categories
-- ==========================================
CREATE TABLE ticket_categories (
    category_id INT AUTO_INCREMENT,
    category_name VARCHAR(100) NOT NULL,
    PRIMARY KEY (category_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ==========================================
-- 4. DIMENSION TABLE: support_channels
-- ==========================================
CREATE TABLE support_channels (
    channel_id INT AUTO_INCREMENT,
    channel_name VARCHAR(50) NOT NULL,
    PRIMARY KEY (channel_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ==========================================
-- 5. DIMENSION TABLE: agents
-- ==========================================
CREATE TABLE agents (
    agent_id INT AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    experience_level VARCHAR(20) NOT NULL,
    team VARCHAR(50) NOT NULL,
    region_id INT NOT NULL,
    PRIMARY KEY (agent_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ==========================================
-- 6. DIMENSION TABLE: customers
-- ==========================================
CREATE TABLE customers (
    customer_id INT AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    gender VARCHAR(20) DEFAULT NULL,
    age INT DEFAULT NULL,
    join_date DATE NOT NULL,
    region_id INT NOT NULL,
    city VARCHAR(100) NOT NULL,
    PRIMARY KEY (customer_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ==========================================
-- 7. FACT TABLE: tickets
-- ==========================================
CREATE TABLE tickets (
    ticket_id INT AUTO_INCREMENT,
    customer_id INT NOT NULL,
    product_id INT NOT NULL,
    agent_id INT NOT NULL,
    category_id INT NOT NULL,
    channel_id INT NOT NULL,
    created_date DATETIME NOT NULL,
    closed_date DATETIME DEFAULT NULL,
    priority VARCHAR(15) NOT NULL DEFAULT 'Medium',
    status VARCHAR(20) NOT NULL DEFAULT 'Open',
    resolution_time_minutes INT DEFAULT NULL,
    customer_rating INT DEFAULT NULL,
    complaint_description TEXT DEFAULT NULL,
    PRIMARY KEY (ticket_id)
) ENGINE=InnoDB AUTO_INCREMENT=100001 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
