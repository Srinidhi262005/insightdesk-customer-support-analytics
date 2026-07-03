-- ==========================================
-- SPRINT 5: DATA VALIDATION & QA DIAGNOSTICS
-- Project: InsightDesk Support Analytics
-- Engineer: Senior Database Engineer
-- ==========================================

USE insightdesk_warehouse;

-- ==========================================
-- QUERY 1: VERIFY RECORD COUNTS ACROSS ALL TABLES
-- ==========================================
-- Checks that the rows imported match expected counts:
-- - regions: 4, products: 6, categories: 8, channels: 5, agents: 25, customers: 1522, tickets: 12000
SELECT 'regions' AS table_name, COUNT(*) AS actual_row_count FROM regions
UNION ALL
SELECT 'products', COUNT(*) FROM products
UNION ALL
SELECT 'ticket_categories', COUNT(*) FROM ticket_categories
UNION ALL
SELECT 'support_channels', COUNT(*) FROM support_channels
UNION ALL
SELECT 'agents', COUNT(*) FROM agents
UNION ALL
SELECT 'customers', COUNT(*) FROM customers
UNION ALL
SELECT 'tickets', COUNT(*) FROM tickets;


-- ==========================================
-- QUERY 2: IDENTIFY DUPLICATE CUSTOMER PROFILES
-- ==========================================
-- Locates the duplicate customer lines injected deliberately (Sprint 4: 1.5% duplicate threshold)
SELECT customer_id, name, city, COUNT(*) AS occurrence_count
FROM customers
GROUP BY customer_id, name, city
HAVING COUNT(*) > 1
ORDER BY occurrence_count DESC;


-- ==========================================
-- QUERY 3: ANALYZE NULL / MISSING FIELDS IN DEMOGRAPHICS
-- ==========================================
-- Quantifies blank values across sensitive demographics in customer records
SELECT 
    COUNT(*) AS total_customer_records,
    SUM(CASE WHEN age IS NULL THEN 1 ELSE 0 END) AS missing_age_count,
    ROUND(100.0 * SUM(CASE WHEN age IS NULL THEN 1 ELSE 0 END) / COUNT(*), 2) AS missing_age_percentage,
    SUM(CASE WHEN gender IS NULL THEN 1 ELSE 0 END) AS missing_gender_count,
    ROUND(100.0 * SUM(CASE WHEN gender IS NULL THEN 1 ELSE 0 END) / COUNT(*), 2) AS missing_gender_percentage
FROM customers;


-- ==========================================
-- QUERY 4: ANALYZE UNSTRUCTURED BLANKS & MISSING SURVEY FEEDBACK
-- ==========================================
-- Audits tickets to find empty descriptions or missing CSAT scores on resolved issues
SELECT
    SUM(CASE WHEN complaint_description IS NULL OR TRIM(complaint_description) = '' THEN 1 ELSE 0 END) AS blank_complaints_count,
    SUM(CASE WHEN status IN ('Resolved', 'Closed') AND customer_rating IS NULL THEN 1 ELSE 0 END) AS resolved_without_feedback_count,
    ROUND(100.0 * SUM(CASE WHEN status IN ('Resolved', 'Closed') AND customer_rating IS NULL THEN 1 ELSE 0 END) / SUM(CASE WHEN status IN ('Resolved', 'Closed') THEN 1 ELSE 0 END), 2) AS missing_csat_percentage
FROM tickets;


-- ==========================================
-- QUERY 5: BROKEN FOREIGN KEYS (REFERENTIAL INTEGRITY ORPHANS)
-- ==========================================
-- Ensures there are absolutely zero parent-child orphan keys in the transactional table
SELECT 
    (SELECT COUNT(*) FROM tickets t LEFT JOIN customers c ON t.customer_id = c.customer_id WHERE c.customer_id IS NULL) AS orphan_customers,
    (SELECT COUNT(*) FROM tickets t LEFT JOIN products p ON t.product_id = p.product_id WHERE p.product_id IS NULL) AS orphan_products,
    (SELECT COUNT(*) FROM tickets t LEFT JOIN agents a ON t.agent_id = a.agent_id WHERE a.agent_id IS NULL) AS orphan_agents,
    (SELECT COUNT(*) FROM tickets t LEFT JOIN ticket_categories tc ON t.category_id = tc.category_id WHERE tc.category_id IS NULL) AS orphan_categories,
    (SELECT COUNT(*) FROM tickets t LEFT JOIN support_channels sc ON t.channel_id = sc.channel_id WHERE sc.channel_id IS NULL) AS orphan_channels;


-- ==========================================
-- QUERY 6: IDENTIFY INVALID DATE RELATIONSHIPS
-- ==========================================
-- Audits dates to ensure logical timeline sequencing (closure cannot occur before creation)
SELECT COUNT(*) AS invalid_chronological_tickets
FROM tickets
WHERE closed_date IS NOT NULL AND closed_date < created_date;


-- ==========================================
-- QUERY 7: IDENTIFY FUTURE SUBSCRIBER JOIN LOGS
-- ==========================================
-- Locates subscriber logs occurring after today (representing active logging bugs)
SELECT customer_id, name, join_date
FROM customers
WHERE join_date > '2026-07-02'
ORDER BY join_date ASC;


-- ==========================================
-- QUERY 8: BACKLOG WORKFLOW STATE CONSISTENCY
-- ==========================================
-- Audits state logic transitions:
-- 1. Open/Pending tickets must not have resolution metrics.
-- 2. Resolved/Closed tickets must have resolution metrics.
SELECT 
    SUM(CASE WHEN status IN ('Open', 'Pending') AND (closed_date IS NOT NULL OR resolution_time_minutes IS NOT NULL) THEN 1 ELSE 0 END) AS open_tickets_with_resolution_metrics,
    SUM(CASE WHEN status IN ('Resolved', 'Closed') AND (closed_date IS NULL OR resolution_time_minutes IS NULL) THEN 1 ELSE 0 END) AS closed_tickets_without_resolution_metrics;


-- ==========================================
-- QUERY 9: DEMOGRAPHIC BOUNDARY OUTLIERS
-- ==========================================
-- Identifies customer age outliers (e.g., negative values or extreme longevity outliers)
SELECT customer_id, name, age
FROM customers
WHERE age IS NOT NULL AND (age < 18 OR age > 110)
ORDER BY age ASC;
