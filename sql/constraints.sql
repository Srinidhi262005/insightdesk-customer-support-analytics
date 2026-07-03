-- ==========================================
-- SPRINT 5: CONSTRAINTS & REFERENTIAL INTEGRITY SCRIPT
-- Project: InsightDesk Support Analytics
-- Engineer: Senior Database Engineer
-- ==========================================

USE insightdesk_warehouse;

-- ==========================================
-- 1. UNIQUE CONSTRAINTS FOR MASTER DATA
-- ==========================================

-- Ensure unique dimension identifiers to prevent catalog duplicate entries
ALTER TABLE regions
    ADD CONSTRAINT uq_region_name UNIQUE (region_name);

ALTER TABLE products
    ADD CONSTRAINT uq_product_name UNIQUE (product_name);

-- Note: ticket_categories and support_channels raw CSV files have some whitespaces
-- which must be cleaned before adding these constraints, or handled during import.
-- They are declared here for clean system execution:
ALTER TABLE ticket_categories
    ADD CONSTRAINT uq_category_name UNIQUE (category_name);

ALTER TABLE support_channels
    ADD CONSTRAINT uq_channel_name UNIQUE (channel_name);


-- ==========================================
-- 2. FOREIGN KEY CONSTRAINTS (REFERENTIAL INTEGRITY)
-- ==========================================

-- Relate agents to their primary operational region
ALTER TABLE agents
    ADD CONSTRAINT fk_agents_region
    FOREIGN KEY (region_id) REFERENCES regions(region_id)
    ON DELETE RESTRICT ON UPDATE CASCADE;

-- Relate customers to their primary regional residency
ALTER TABLE customers
    ADD CONSTRAINT fk_customers_region
    FOREIGN KEY (region_id) REFERENCES regions(region_id)
    ON DELETE RESTRICT ON UPDATE CASCADE;

-- Relate transactional support tickets to master entities
ALTER TABLE tickets
    ADD CONSTRAINT fk_tickets_customer
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
    ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE tickets
    ADD CONSTRAINT fk_tickets_product
    FOREIGN KEY (product_id) REFERENCES products(product_id)
    ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE tickets
    ADD CONSTRAINT fk_tickets_agent
    FOREIGN KEY (agent_id) REFERENCES agents(agent_id)
    ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE tickets
    ADD CONSTRAINT fk_tickets_category
    FOREIGN KEY (category_id) REFERENCES ticket_categories(category_id)
    ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE tickets
    ADD CONSTRAINT fk_tickets_channel
    FOREIGN KEY (channel_id) REFERENCES support_channels(channel_id)
    ON DELETE RESTRICT ON UPDATE CASCADE;


-- ==========================================
-- 3. CHECK CONSTRAINTS (MySQL 8.0+ ENFORCED VALIDATION)
-- ==========================================

-- Restrict agent workforce seniority classifications
ALTER TABLE agents
    ADD CONSTRAINT chk_agent_experience
    CHECK (experience_level IN ('Junior', 'Mid-Level', 'Senior'));

-- Enforce standard business ticket parameters
ALTER TABLE tickets
    ADD CONSTRAINT chk_ticket_priority
    CHECK (priority IN ('Low', 'Medium', 'High', 'Urgent'));

ALTER TABLE tickets
    ADD CONSTRAINT chk_ticket_status
    CHECK (status IN ('Open', 'Pending', 'Resolved', 'Closed'));

-- Ensure CSAT feedback surveys are within a standard 5-star rating scale
ALTER TABLE tickets
    ADD CONSTRAINT chk_ticket_rating
    CHECK (customer_rating IS NULL OR (customer_rating BETWEEN 1 AND 5));

-- Ensure resolution time cannot be negative
ALTER TABLE tickets
    ADD CONSTRAINT chk_resolution_minutes
    CHECK (resolution_time_minutes IS NULL OR (resolution_time_minutes >= 0));

-- Logical date validation: closure cannot occur before lodging
ALTER TABLE tickets
    ADD CONSTRAINT chk_dates_logical
    CHECK (closed_date IS NULL OR (closed_date >= created_date));

/*
OPERATIONAL ADVISORY FOR DATA CLEANING (SPRINT 6):
--------------------------------------------------
Since our raw CSV datasets contain intentional dirty rows for analytical QA:
1. 'customers.csv' contains negative ages (-8) and outliers (145), as well as duplicate rows.
2. 'ticket_categories.csv' contains leading and trailing spaces (" Network Issue ").

During the initial ingestion, FOREIGN KEY checks and CHECK constraints can be temporarily disabled 
using 'SET FOREIGN_KEY_CHECKS = 0;'. Once Python has executed the pandas data-cleaning notebook 
and consolidated the tables, these constraints must be formally enabled to protect database state.
*/
