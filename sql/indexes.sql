-- ==========================================
-- SPRINT 5: DATABASE INDEXING STRATEGY SCRIPT
-- Project: InsightDesk Support Analytics
-- Engineer: Senior Database Engineer
-- ==========================================

USE insightdesk_warehouse;

-- ==========================================
-- 1. FACT TABLE FOREIGN KEY INDEXES (JOIN OPTIMIZATION)
-- ==========================================

-- MySQL automatically creates indexes on primary keys, but we must index foreign keys on the fact table.
-- These are critical for fast multi-table star schema JOIN operations.

CREATE INDEX idx_tickets_customer_id ON tickets (customer_id);
-- USEFULNESS: Speeds up joins between tickets and customers. Essential for running subscriber-specific diagnostics or segmenting volumes.

CREATE INDEX idx_tickets_product_id ON tickets (product_id);
-- USEFULNESS: Essential for product-level analytics (e.g., total tickets, resolution times by Fiber, Mobile, Broadband).

CREATE INDEX idx_tickets_agent_id ON tickets (agent_id);
-- USEFULNESS: Optimizes workforce productivity queries, tracking individual agent ticket loads, and average resolution times.

CREATE INDEX idx_tickets_category_id ON tickets (category_id);
-- USEFULNESS: Facilitates joining ticket classifications (e.g., Network Outage vs. Billing Query) to look up human-readable descriptions.

CREATE INDEX idx_tickets_channel_id ON tickets (channel_id);
-- USEFULNESS: Accelerates channel distribution analysis (Email, Live Chat, Phone, Web Portal).


-- ==========================================
-- 2. FACT TABLE TEMPORAL & ATTRIBUTE INDEXES (WHERE, GROUP BY, ORDER BY OPTIMIZATION)
-- ==========================================

CREATE INDEX idx_tickets_created_date ON tickets (created_date);
-- USEFULNESS: 
-- - WHERE: Speeds up queries filtering by custom timeframes (e.g., 'created_date >= "2026-01-01"').
-- - GROUP BY: Optimizes trend analysis (grouping tickets by day, week, month, or year).
-- - ORDER BY: Avoids expensive filesorts when presenting chronological logs to managers.

CREATE INDEX idx_tickets_status ON tickets (status);
-- USEFULNESS: 
-- - WHERE: Strongly accelerates active queue monitoring dashboards (filtering for 'Open' or 'Pending' tickets).
-- - GROUP BY: Fast counts of operational backlog distribution.

CREATE INDEX idx_tickets_priority ON tickets (priority);
-- USEFULNESS: 
-- - WHERE: Helps emergency escalation workflows quickly grab 'Urgent' or 'High' priority issues.
-- - GROUP BY: Segments SLAs and resolution trends by ticket severity.

-- Composite Index for Status & Priority (Advanced Executive Dashboard Query Optimization)
CREATE INDEX idx_tickets_status_priority ON tickets (status, priority);
-- USEFULNESS: Optimizes compound queries like 'WHERE status = "Open" AND priority = "Urgent"' which are the primary operational focus of managers.


-- ==========================================
-- 3. DIMENSION TABLE INDEXES (GEOGRAPHY & OPERATIONS OPTIMIZATION)
-- ==========================================

CREATE INDEX idx_customers_region_id ON customers (region_id);
-- USEFULNESS: Speeds up regional demographics analysis when joining customers to geographical definitions.

CREATE INDEX idx_agents_region_id ON agents (region_id);
-- USEFULNESS: Facilitates joining regional offices to check workforce regional allocation.

CREATE INDEX idx_customers_city ON customers (city);
-- USEFULNESS: Optimizes granular geo-analytics (e.g., identifying municipal broadband outages by grouping by city).

CREATE INDEX idx_agents_team ON agents (team);
-- USEFULNESS: Speeds up filtering and grouping by specific departments (e.g., 'WHERE team = "Network Engineering"').
