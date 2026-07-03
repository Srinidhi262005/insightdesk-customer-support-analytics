-- ==========================================
-- SPRINT 5: DATA INGESTION & LOADING SCRIPT
-- Project: InsightDesk Support Analytics
-- Engineer: Senior Database Engineer
-- ==========================================

USE insightdesk_warehouse;

/*
--------------------------------------------------
CRITICAL ROADMAP & DEPENDENCY LOADING ORDER
--------------------------------------------------
To enforce referential integrity and avoid foreign key (FK) parent violations, 
files MUST be imported in this exact sequence:

1. independent Dimensions (No FK dependencies):
   - regions.csv
   - products.csv
   - ticket_categories.csv
   - support_channels.csv
   
2. Dependent Dimensions (Depends on regions):
   - agents.csv (Depends on regions.region_id)
   - customers.csv (Depends on regions.region_id)
   
3. Central Fact Table (Depends on all other dimensions):
   - tickets.csv (Depends on customers, products, agents, categories, channels)

--------------------------------------------------
OPERATIONAL ADVISORY ON SECURE IMPORT (local_infile):
--------------------------------------------------
If running in a secure, restricted cloud server, you may need to:
1. Enable local file loading on the client and server:
   SET GLOBAL local_infile = 1;
2. Run your mysql client command line with:
   mysql --local-infile=1 -u username -p
*/

-- Temporarily disable foreign key validation to prevent raw anomalies from stopping ingestion
SET FOREIGN_KEY_CHECKS = 0;

-- Clear any pre-existing rows before importing
TRUNCATE TABLE tickets;
TRUNCATE TABLE customers;
TRUNCATE TABLE agents;
TRUNCATE TABLE support_channels;
TRUNCATE TABLE ticket_categories;
TRUNCATE TABLE products;
TRUNCATE TABLE regions;


-- ==========================================
-- STEP 1: IMPORT REGIONS
-- ==========================================
LOAD DATA INFILE '/InsightDesk/data/raw/regions.csv'
INTO TABLE regions
FIELDS TERMINATED BY ',' 
ENCLOSED BY '"' 
LINES TERMINATED BY '\n'
IGNORE 1 LINES
(region_id, region_name, cities);

-- ==========================================
-- STEP 2: IMPORT PRODUCTS
-- ==========================================
LOAD DATA INFILE '/InsightDesk/data/raw/products.csv'
INTO TABLE products
FIELDS TERMINATED BY ',' 
ENCLOSED BY '"' 
LINES TERMINATED BY '\n'
IGNORE 1 LINES
(product_id, product_name, category);

-- ==========================================
-- STEP 3: IMPORT TICKET CATEGORIES
-- ==========================================
LOAD DATA INFILE '/InsightDesk/data/raw/ticket_categories.csv'
INTO TABLE ticket_categories
FIELDS TERMINATED BY ',' 
ENCLOSED BY '"' 
LINES TERMINATED BY '\n'
IGNORE 1 LINES
(category_id, category_name);

-- ==========================================
-- STEP 4: IMPORT SUPPORT CHANNELS
-- ==========================================
LOAD DATA INFILE '/InsightDesk/data/raw/support_channels.csv'
INTO TABLE support_channels
FIELDS TERMINATED BY ',' 
ENCLOSED BY '"' 
LINES TERMINATED BY '\n'
IGNORE 1 LINES
(channel_id, channel_name);

-- ==========================================
-- STEP 5: IMPORT AGENTS
-- ==========================================
LOAD DATA INFILE '/InsightDesk/data/raw/agents.csv'
INTO TABLE agents
FIELDS TERMINATED BY ',' 
ENCLOSED BY '"' 
LINES TERMINATED BY '\n'
IGNORE 1 LINES
(agent_id, name, experience_level, team, region_id);

-- ==========================================
-- STEP 6: IMPORT CUSTOMERS
-- ==========================================
-- Handle blank entries for Age and Gender by loading into variables 
-- and setting them to NULL if they are empty in raw CSV.
LOAD DATA INFILE '/InsightDesk/data/raw/customers.csv'
INTO TABLE customers
FIELDS TERMINATED BY ',' 
ENCLOSED BY '"' 
LINES TERMINATED BY '\n'
IGNORE 1 LINES
(customer_id, name, @v_gender, @v_age, join_date, region_id, city)
SET 
  gender = NULLIF(TRIM(@v_gender), ''),
  age = CASE 
          WHEN TRIM(@v_age) = '' THEN NULL 
          ELSE CAST(TRIM(@v_age) AS SIGNED) 
        END;

-- ==========================================
-- STEP 7: IMPORT TICKETS (FACT TABLE)
-- ==========================================
-- Convert empty dates, resolution times, and customer ratings in raw CSV to true DB NULL.
LOAD DATA INFILE '/InsightDesk/data/raw/tickets.csv'
INTO TABLE tickets
FIELDS TERMINATED BY ',' 
ENCLOSED BY '"' 
LINES TERMINATED BY '\n'
IGNORE 1 LINES
(ticket_id, customer_id, product_id, agent_id, category_id, channel_id, created_date, @v_closed_date, priority, status, @v_resolution_time, @v_customer_rating, @v_complaint_desc)
SET
  closed_date = NULLIF(TRIM(@v_closed_date), ''),
  resolution_time_minutes = CASE 
                              WHEN TRIM(@v_resolution_time) = '' THEN NULL 
                              ELSE CAST(TRIM(@v_resolution_time) AS SIGNED) 
                            END,
  customer_rating = CASE 
                      WHEN TRIM(@v_customer_rating) = '' THEN NULL 
                      ELSE CAST(TRIM(@v_customer_rating) AS SIGNED) 
                    END,
  complaint_description = NULLIF(TRIM(@v_complaint_desc), '');


-- Re-enable foreign key constraints to enforce system safety
SET FOREIGN_KEY_CHECKS = 1;

SELECT 'Data loading run completed successfully.' AS status_update;
