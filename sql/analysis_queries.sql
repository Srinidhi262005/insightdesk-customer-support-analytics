-- =========================================================================
-- SPRINT 7: ENTERPRISE SQL BUSINESS ANALYSIS WORKBOOK
-- Project: InsightDesk - Customer Support Analytics Platform
-- Author: Senior Business Data Analyst
-- Date: 2026-07-02
-- Database: MySQL 8.0+
-- Description: Comprehensive suite of 55 analytical queries spanning basic, 
--              intermediate, and advanced analytics to extract enterprise 
--              intelligence and operational support insights.
-- =========================================================================

USE insightdesk_warehouse;

-- =========================================================================
-- SECTION 1 – BASIC SQL (15 QUERIES)
-- =========================================================================

-- -------------------------------------------------------------------------
-- Query 1: Total Support Tickets Count
-- -------------------------------------------------------------------------
-- Business Question: What is the total volume of support tickets registered?
-- Explanation: Count the total rows in the main fact table 'tickets'.
-- Expected Business Insight: Baseline metrics to size the volume of customer service activity.
SELECT COUNT(*) AS total_tickets 
FROM tickets;


-- -------------------------------------------------------------------------
-- Query 2: Open Tickets Count
-- -------------------------------------------------------------------------
-- Business Question: How many support tickets are currently open in the active backlog?
-- Explanation: Filters tickets where status is exactly 'Open'.
-- Expected Business Insight: Displays current unresolved backlog, representing immediate workload.
SELECT COUNT(*) AS open_tickets 
FROM tickets 
WHERE status = 'Open';


-- -------------------------------------------------------------------------
-- Query 3: Closed or Resolved Tickets Count
-- -------------------------------------------------------------------------
-- Business Question: How many support tickets have been successfully closed or resolved?
-- Explanation: Checks for statuses 'Closed' or 'Resolved'.
-- Expected Business Insight: Measures historical volume of issues successfully addressed.
SELECT COUNT(*) AS closed_resolved_tickets 
FROM tickets 
WHERE status IN ('Closed', 'Resolved');


-- -------------------------------------------------------------------------
-- Query 4: Pending Tickets Count
-- -------------------------------------------------------------------------
-- Business Question: How many support tickets are currently pending action from third parties or customers?
-- Explanation: Filters for tickets with 'Pending' status.
-- Expected Business Insight: Highlights cases blocked or awaiting client feedback, requiring follow-up.
SELECT COUNT(*) AS pending_tickets 
FROM tickets 
WHERE status = 'Pending';


-- -------------------------------------------------------------------------
-- Query 5: Tickets by Product
-- -------------------------------------------------------------------------
-- Business Question: Which products generate the highest volume of support tickets?
-- Explanation: Group ticket counts by product name and order descending.
-- Expected Business Insight: Directs attention to products causing the most frustration.
SELECT p.product_name, COUNT(t.ticket_id) AS ticket_count 
FROM tickets t 
JOIN products p ON t.product_id = p.product_id 
GROUP BY p.product_name 
ORDER BY ticket_count DESC;


-- -------------------------------------------------------------------------
-- Query 6: Tickets by Region
-- -------------------------------------------------------------------------
-- Business Question: Where are our support requests geographically concentrated?
-- Explanation: Join tickets, customers, and regions to group ticket counts.
-- Expected Business Insight: Helps determine staffing levels and localization needs based on customer locations.
SELECT r.region_name, COUNT(t.ticket_id) AS ticket_count 
FROM tickets t 
JOIN customers c ON t.customer_id = c.customer_id 
JOIN regions r ON c.region_id = r.region_id 
GROUP BY r.region_name 
ORDER BY ticket_count DESC;


-- -------------------------------------------------------------------------
-- Query 7: Tickets by Support Channel
-- -------------------------------------------------------------------------
-- Business Question: Which support channels are most preferred by customers?
-- Explanation: Join tickets with support channels and count by channel name.
-- Expected Business Insight: Informs resource allocation across Chat, Email, Phone, Web, and Social.
SELECT sc.channel_name, COUNT(t.ticket_id) AS ticket_count 
FROM tickets t 
JOIN support_channels sc ON t.channel_id = sc.channel_id 
GROUP BY sc.channel_name 
ORDER BY ticket_count DESC;


-- -------------------------------------------------------------------------
-- Query 8: Tickets by Ticket Category
-- -------------------------------------------------------------------------
-- Business Question: What are the root causes or core categories of customer inquiries?
-- Explanation: Join tickets with ticket categories and group by category name.
-- Expected Business Insight: Highlights functional topics (e.g., Billing, Login, Setup) needing process improvement.
SELECT tc.category_name, COUNT(t.ticket_id) AS ticket_count 
FROM tickets t 
JOIN ticket_categories tc ON t.category_id = tc.category_id 
GROUP BY tc.category_name 
ORDER BY ticket_count DESC;


-- -------------------------------------------------------------------------
-- Query 9: Tickets by Priority
-- -------------------------------------------------------------------------
-- Business Question: What is the distribution of ticket priorities in our queue?
-- Explanation: Groups by priority and orders using custom priority field ranking.
-- Expected Business Insight: Provides visibility into the urgency profile of the backlog.
SELECT priority, COUNT(*) AS ticket_count 
FROM tickets 
GROUP BY priority 
ORDER BY FIELD(priority, 'Low', 'Medium', 'High', 'Urgent');


-- -------------------------------------------------------------------------
-- Query 10: Average Customer Satisfaction Rating (CSAT)
-- -------------------------------------------------------------------------
-- Business Question: What is our overall Customer Satisfaction (CSAT) rating on resolved issues?
-- Explanation: Averages customer ratings for resolved or closed tickets.
-- Expected Business Insight: Serves as the ultimate quality KPI for the customer experience organization.
SELECT ROUND(AVG(customer_rating), 2) AS avg_csat 
FROM tickets 
WHERE status IN ('Resolved', 'Closed') AND customer_rating IS NOT NULL;


-- -------------------------------------------------------------------------
-- Query 11: Average Resolution Time in Minutes
-- -------------------------------------------------------------------------
-- Business Question: On average, how long does it take to resolve a support ticket?
-- Explanation: Calculates mean resolution time in minutes for resolved cases.
-- Expected Business Insight: Measures operational efficiency and response speed.
SELECT ROUND(AVG(resolution_time_minutes), 2) AS avg_resolution_time_minutes 
FROM tickets 
WHERE status IN ('Resolved', 'Closed') AND resolution_time_minutes IS NOT NULL;


-- -------------------------------------------------------------------------
-- Query 12: Customer Gender Distribution
-- -------------------------------------------------------------------------
-- Business Question: What is the demographic gender split of our customer base?
-- Explanation: Group customers by gender, filling nulls with 'Unknown'.
-- Expected Business Insight: Offers insight into market demographics for tailored customer relations.
SELECT COALESCE(gender, 'Unknown') AS gender, COUNT(*) AS customer_count 
FROM customers 
GROUP BY gender 
ORDER BY customer_count DESC;


-- -------------------------------------------------------------------------
-- Query 13: Average Customer Age
-- -------------------------------------------------------------------------
-- Business Question: What is the average age of our customer base?
-- Explanation: Compute the average value of the 'age' column in 'customers'.
-- Expected Business Insight: Informs age-appropriate UI/UX design and channel engagement strategies.
SELECT ROUND(AVG(age), 2) AS avg_age 
FROM customers 
WHERE age IS NOT NULL;


-- -------------------------------------------------------------------------
-- Query 14: Active Agents Count
-- -------------------------------------------------------------------------
-- Business Question: How many support agents are registered on the platform?
-- Explanation: Counts total rows in the 'agents' table.
-- Expected Business Insight: Helps size the active workforce supporting customers.
SELECT COUNT(*) AS active_agents 
FROM agents;


-- -------------------------------------------------------------------------
-- Query 15: Total Unique Customers Serviced
-- -------------------------------------------------------------------------
-- Business Question: How many unique customers have filed support tickets?
-- Explanation: Calculates the distinct number of customers present in the tickets table.
-- Expected Business Insight: Reveals reach and user penetration of the customer support desk.
SELECT COUNT(DISTINCT customer_id) AS unique_customers_served 
FROM tickets;


-- =========================================================================
-- SECTION 2 – INTERMEDIATE SQL (20 QUERIES)
-- =========================================================================

-- -------------------------------------------------------------------------
-- Query 16: Monthly Ticket Trends
-- -------------------------------------------------------------------------
-- Business Question: How is the ticket volume trending month-over-month?
-- Explanation: Extracts year and month from the ticket creation date and aggregates.
-- Expected Business Insight: Identifies seasonal peaks and volume growth to plan seasonal staffing.
SELECT DATE_FORMAT(created_date, '%Y-%m') AS created_month, COUNT(*) AS ticket_count 
FROM tickets 
GROUP BY created_month 
ORDER BY created_month;


-- -------------------------------------------------------------------------
-- Query 17: Region Performance Summary
-- -------------------------------------------------------------------------
-- Business Question: How do the regions compare in terms of ticket volume, resolution speed, and satisfaction?
-- Explanation: Joins customers, regions, and tickets to aggregate operational KPIs.
-- Expected Business Insight: Isolates underperforming regions with high resolution times or low ratings.
SELECT 
    r.region_name, 
    COUNT(t.ticket_id) AS total_tickets, 
    ROUND(AVG(t.resolution_time_minutes), 2) AS avg_resolution_time_minutes, 
    ROUND(AVG(t.customer_rating), 2) AS avg_csat 
FROM tickets t 
JOIN customers c ON t.customer_id = c.customer_id 
JOIN regions r ON c.region_id = r.region_id 
WHERE t.status IN ('Resolved', 'Closed') 
GROUP BY r.region_name 
ORDER BY avg_csat DESC;


-- -------------------------------------------------------------------------
-- Query 18: Product Performance Metrics
-- -------------------------------------------------------------------------
-- Business Question: Which specific products exhibit the highest volume of issues and lowest CSAT?
-- Explanation: Groups ticket volume and ratings by product name.
-- Expected Business Insight: Identifies problematic software or hardware lines to feed back to QA/Product teams.
SELECT 
    p.product_name, 
    p.category AS product_category, 
    COUNT(t.ticket_id) AS ticket_volume, 
    ROUND(AVG(t.customer_rating), 2) AS avg_rating 
FROM tickets t 
JOIN products p ON t.product_id = p.product_id 
WHERE t.status IN ('Resolved', 'Closed') 
GROUP BY p.product_name, p.category 
ORDER BY ticket_volume DESC;


-- -------------------------------------------------------------------------
-- Query 19: Agent Performance Audit
-- -------------------------------------------------------------------------
-- Business Question: Who are our top-performing agents based on volume and CSAT?
-- Explanation: Groups resolution performance by agent and filters for a baseline threshold of 5 closed tickets.
-- Expected Business Insight: Recognizes champions for leadership tracks and targets agents requiring performance coaching.
SELECT 
    a.name AS agent_name, 
    a.team AS agent_team, 
    COUNT(t.ticket_id) AS resolved_tickets, 
    ROUND(AVG(t.resolution_time_minutes), 2) AS avg_resolution_time_minutes, 
    ROUND(AVG(t.customer_rating), 2) AS avg_csat 
FROM tickets t 
JOIN agents a ON t.agent_id = a.agent_id 
WHERE t.status IN ('Resolved', 'Closed') 
GROUP BY a.name, a.team 
HAVING resolved_tickets >= 5 
ORDER BY avg_csat DESC;


-- -------------------------------------------------------------------------
-- Query 20: SLA Compliance Rate by Priority
-- -------------------------------------------------------------------------
-- Business Question: What is our Service Level Agreement (SLA) compliance rate across different priorities?
-- Explanation: Compares resolution time to priority thresholds: Urgent (3h), High (6h), Medium (24h), Low (48h).
-- Expected Business Insight: Spotlights SLA breaches in high-priority tickets, which carry the greatest operational risk.
SELECT 
    priority,
    COUNT(*) AS total_closed_tickets,
    SUM(CASE 
        WHEN priority = 'Urgent' AND resolution_time_minutes <= 180 THEN 1
        WHEN priority = 'High' AND resolution_time_minutes <= 360 THEN 1
        WHEN priority = 'Medium' AND resolution_time_minutes <= 1440 THEN 1
        WHEN priority = 'Low' AND resolution_time_minutes <= 2880 THEN 1
        ELSE 0 
    END) AS sla_compliant_count,
    ROUND((SUM(CASE 
        WHEN priority = 'Urgent' AND resolution_time_minutes <= 180 THEN 1
        WHEN priority = 'High' AND resolution_time_minutes <= 360 THEN 1
        WHEN priority = 'Medium' AND resolution_time_minutes <= 1440 THEN 1
        WHEN priority = 'Low' AND resolution_time_minutes <= 2880 THEN 1
        ELSE 0 
    END) / COUNT(*)) * 100, 2) AS sla_compliance_pct
FROM tickets 
WHERE status IN ('Resolved', 'Closed') AND resolution_time_minutes IS NOT NULL
GROUP BY priority
ORDER BY FIELD(priority, 'Low', 'Medium', 'High', 'Urgent');


-- -------------------------------------------------------------------------
-- Query 21: Overall SLA Compliance Rate
-- -------------------------------------------------------------------------
-- Business Question: What is the overall percentage of tickets meeting SLA requirements?
-- Explanation: Unified ratio of SLA-compliant tickets of all priorities to total closed tickets.
-- Expected Business Insight: Key high-level KPI to report to stakeholders on operational efficiency.
SELECT 
    COUNT(*) AS total_closed_tickets,
    SUM(CASE 
        WHEN priority = 'Urgent' AND resolution_time_minutes <= 180 THEN 1
        WHEN priority = 'High' AND resolution_time_minutes <= 360 THEN 1
        WHEN priority = 'Medium' AND resolution_time_minutes <= 1440 THEN 1
        WHEN priority = 'Low' AND resolution_time_minutes <= 2880 THEN 1
        ELSE 0 
    END) AS compliant_tickets,
    ROUND((SUM(CASE 
        WHEN priority = 'Urgent' AND resolution_time_minutes <= 180 THEN 1
        WHEN priority = 'High' AND resolution_time_minutes <= 360 THEN 1
        WHEN priority = 'Medium' AND resolution_time_minutes <= 1440 THEN 1
        WHEN priority = 'Low' AND resolution_time_minutes <= 2880 THEN 1
        ELSE 0 
    END) / COUNT(*)) * 100, 2) AS overall_sla_compliance_pct
FROM tickets 
WHERE status IN ('Resolved', 'Closed') AND resolution_time_minutes IS NOT NULL;


-- -------------------------------------------------------------------------
-- Query 22: Escalation Rate by Category
-- -------------------------------------------------------------------------
-- Business Question: Which support categories require the most high-severity escalations?
-- Explanation: Measures ratio of 'High' or 'Urgent' priority tickets within each ticket category.
-- Expected Business Insight: Reveals topics with high critical paths (e.g. Server Downtime, Payment Failures).
SELECT 
    tc.category_name, 
    COUNT(t.ticket_id) AS total_tickets, 
    SUM(CASE WHEN t.priority IN ('High', 'Urgent') THEN 1 ELSE 0 END) AS high_priority_tickets, 
    ROUND((SUM(CASE WHEN t.priority IN ('High', 'Urgent') THEN 1 ELSE 0 END) / COUNT(*)) * 100, 2) AS escalation_rate_pct 
FROM tickets t 
JOIN ticket_categories tc ON t.category_id = tc.category_id 
GROUP BY tc.category_name 
ORDER BY escalation_rate_pct DESC;


-- -------------------------------------------------------------------------
-- Query 23: Average Rating by Product Category
-- -------------------------------------------------------------------------
-- Business Question: What is the customer sentiment across our distinct product categories?
-- Explanation: Joins tickets and products to average rating across higher-level product categories.
-- Expected Business Insight: Helps determine if hardware, software, or subscription products trigger low satisfaction.
SELECT 
    p.category AS product_category, 
    COUNT(t.ticket_id) AS ticket_count, 
    ROUND(AVG(t.customer_rating), 2) AS avg_rating 
FROM tickets t 
JOIN products p ON t.product_id = p.product_id 
WHERE t.status IN ('Resolved', 'Closed') 
GROUP BY p.category 
ORDER BY avg_rating DESC;


-- -------------------------------------------------------------------------
-- Query 24: Average Rating by Customer Region
-- -------------------------------------------------------------------------
-- Business Question: Are customers in specific regions systematically more satisfied or frustrated?
-- Explanation: Join tickets, customers, and regions to analyze CSAT by geography.
-- Expected Business Insight: Highlights localized operational gaps or market-specific frustrations.
SELECT 
    r.region_name, 
    COUNT(t.ticket_id) AS ticket_count, 
    ROUND(AVG(t.customer_rating), 2) AS avg_rating 
FROM tickets t 
JOIN customers c ON t.customer_id = c.customer_id 
JOIN regions r ON c.region_id = r.region_id 
WHERE t.status IN ('Resolved', 'Closed') 
GROUP BY r.region_name 
ORDER BY avg_rating DESC;


-- -------------------------------------------------------------------------
-- Query 25: Average Resolution Time by Ticket Category
-- -------------------------------------------------------------------------
-- Business Question: Which ticket categories take the longest time to resolve?
-- Explanation: Compute the average duration in minutes for each category line.
-- Expected Business Insight: Uncovers complex domains (e.g. bug resolution, refunds) that create queue bottlenecks.
SELECT 
    tc.category_name, 
    COUNT(t.ticket_id) AS ticket_count, 
    ROUND(AVG(t.resolution_time_minutes), 2) AS avg_resolution_time_minutes 
FROM tickets t 
JOIN ticket_categories tc ON t.category_id = tc.category_id 
WHERE t.status IN ('Resolved', 'Closed') 
GROUP BY tc.category_name 
ORDER BY avg_resolution_time_minutes ASC;


-- -------------------------------------------------------------------------
-- Query 26: Top Customers by Ticket Volume
-- -------------------------------------------------------------------------
-- Business Question: Who are our top 10 most active customers in terms of ticket submissions?
-- Explanation: Aggregates total ticket submissions grouped by customer.
-- Expected Business Insight: Pinpoints "noisy" users or customer accounts experiencing chronic system issues.
SELECT 
    c.customer_id, 
    c.name AS customer_name, 
    r.region_name, 
    COUNT(t.ticket_id) AS ticket_volume 
FROM tickets t 
JOIN customers c ON t.customer_id = c.customer_id 
JOIN regions r ON c.region_id = r.region_id 
GROUP BY c.customer_id, c.name, r.region_name 
ORDER BY ticket_volume DESC 
LIMIT 10;


-- -------------------------------------------------------------------------
-- Query 27: Repeat Customers Identification
-- -------------------------------------------------------------------------
-- Business Question: Who are the customers submitting more than one ticket, and what is their volume?
-- Explanation: Use HAVING to filter for customer ticket counts greater than 1.
-- Expected Business Insight: Highlights retention risks; repeat complaints indicate unresolved primary issues.
SELECT 
    c.customer_id, 
    c.name AS customer_name, 
    c.city, 
    COUNT(t.ticket_id) AS ticket_volume 
FROM tickets t 
JOIN customers c ON t.customer_id = c.customer_id 
GROUP BY c.customer_id, c.name, c.city 
HAVING ticket_volume > 1 
ORDER BY ticket_volume DESC 
LIMIT 15;


-- -------------------------------------------------------------------------
-- Query 28: Channel Effectiveness Summary
-- -------------------------------------------------------------------------
-- Business Question: How do our support channels compare on volume, speed, and CSAT?
-- Explanation: Calculates support metrics partitioned by support channel.
-- Expected Business Insight: Guides multi-channel strategic positioning (e.g. encouraging Chat over Email for speed).
SELECT 
    sc.channel_name, 
    COUNT(t.ticket_id) AS ticket_volume, 
    ROUND(AVG(t.resolution_time_minutes), 2) AS avg_resolution_time_minutes, 
    ROUND(AVG(t.customer_rating), 2) AS avg_rating 
FROM tickets t 
JOIN support_channels sc ON t.channel_id = sc.channel_id 
WHERE t.status IN ('Resolved', 'Closed') 
GROUP BY sc.channel_name 
ORDER BY avg_rating DESC;


-- -------------------------------------------------------------------------
-- Query 29: Weekday vs Weekend Ticket Volume Comparison
-- -------------------------------------------------------------------------
-- Business Question: Does support volume differ significantly on weekdays versus weekends?
-- Explanation: Segregates ticket creation dates into Weekday (Mon-Fri) and Weekend (Sat-Sun) to evaluate averages.
-- Expected Business Insight: Tailors weekend scheduling to avoid support bottlenecks or wasted staff costs.
SELECT 
    CASE WHEN DAYOFWEEK(created_date) IN (1, 7) THEN 'Weekend' ELSE 'Weekday' END AS day_type, 
    COUNT(*) AS ticket_volume, 
    ROUND(COUNT(*) / COUNT(DISTINCT DATE(created_date)), 2) AS daily_average_volume 
FROM tickets 
GROUP BY day_type;


-- -------------------------------------------------------------------------
-- Query 30: Monthly Ticket Volume Growth Rate (Aggregate View)
-- -------------------------------------------------------------------------
-- Business Question: What is our monthly ticket intake growth profile?
-- Explanation: Self-compares ticket counts over sequential calendar months.
-- Expected Business Insight: Spotlights growth velocity and platform scale to support scaling infrastructure.
SELECT 
    DATE_FORMAT(created_date, '%Y-%m') AS created_month, 
    COUNT(*) AS current_month_tickets, 
    LAG(COUNT(*)) OVER (ORDER BY DATE_FORMAT(created_date, '%Y-%m')) AS previous_month_tickets, 
    ROUND(((COUNT(*) - LAG(COUNT(*)) OVER (ORDER BY DATE_FORMAT(created_date, '%Y-%m'))) / 
           LAG(COUNT(*)) OVER (ORDER BY DATE_FORMAT(created_date, '%Y-%m'))) * 100, 2) AS growth_rate_pct 
FROM tickets 
GROUP BY created_month 
ORDER BY created_month;


-- -------------------------------------------------------------------------
-- Query 31: Complaint Distribution across Priorities and Categories
-- -------------------------------------------------------------------------
-- Business Question: What is the matrix distribution of tickets by category and priority?
-- Explanation: Pivot ticket counts of priorities across categories.
-- Expected Business Insight: Highlights categories that trigger high-urgency incidents.
SELECT 
    tc.category_name, 
    SUM(CASE WHEN t.priority = 'Low' THEN 1 ELSE 0 END) AS low_priority_count, 
    SUM(CASE WHEN t.priority = 'Medium' THEN 1 ELSE 0 END) AS medium_priority_count, 
    SUM(CASE WHEN t.priority = 'High' THEN 1 ELSE 0 END) AS high_priority_count, 
    SUM(CASE WHEN t.priority = 'Urgent' THEN 1 ELSE 0 END) AS urgent_priority_count, 
    COUNT(*) AS total_tickets 
FROM tickets t 
JOIN ticket_categories tc ON t.category_id = tc.category_id 
GROUP BY tc.category_name 
ORDER BY total_tickets DESC;


-- -------------------------------------------------------------------------
-- Query 32: System Error and Bug Report Keyword Search
-- -------------------------------------------------------------------------
-- Business Question: What percentage of tickets indicate system errors, crashes, or bugs?
-- Explanation: Scan unstructured descriptions using text pattern matching.
-- Expected Business Insight: Flags technical stability failures for the engineering team to address.
SELECT 
    tc.category_name, 
    COUNT(*) AS keyword_ticket_count, 
    ROUND((COUNT(*) / (SELECT COUNT(*) FROM tickets)) * 100, 2) AS pct_of_all_tickets 
FROM tickets t 
JOIN ticket_categories tc ON t.category_id = tc.category_id 
WHERE t.complaint_description LIKE '%error%' 
   OR t.complaint_description LIKE '%crash%' 
   OR t.complaint_description LIKE '%fail%' 
   OR t.complaint_description LIKE '%broken%' 
   OR t.complaint_description LIKE '%bug%' 
GROUP BY tc.category_name 
ORDER BY keyword_ticket_count DESC;


-- -------------------------------------------------------------------------
-- Query 33: Critical Escalation Failures (High/Urgent priority with CSAT 1/2)
-- -------------------------------------------------------------------------
-- Business Question: Which high-priority escalations failed to satisfy customers?
-- Explanation: Finds resolved/closed High/Urgent tickets that received CSAT score 1 or 2.
-- Expected Business Insight: Targets the most damaging failures in customer service for manual QA audit.
SELECT 
    t.ticket_id, 
    c.name AS customer_name, 
    p.product_name, 
    t.priority, 
    t.customer_rating, 
    t.complaint_description 
FROM tickets t 
JOIN customers c ON t.customer_id = c.customer_id 
JOIN products p ON t.product_id = p.product_id 
WHERE t.priority IN ('High', 'Urgent') 
  AND t.customer_rating IN (1, 2) 
  AND t.status IN ('Resolved', 'Closed') 
ORDER BY t.customer_rating ASC, t.ticket_id 
LIMIT 10;


-- -------------------------------------------------------------------------
-- Query 34: Agent Workload Analysis
-- -------------------------------------------------------------------------
-- Business Question: What is the current workload of active (Open/Pending) tickets per agent?
-- Explanation: Sum active tickets per agent.
-- Expected Business Insight: Helps redistribute workload to prevent agent burnout and delayed responses.
SELECT 
    a.name AS agent_name, 
    a.team AS agent_team, 
    SUM(CASE WHEN t.status = 'Open' THEN 1 ELSE 0 END) AS open_tickets, 
    SUM(CASE WHEN t.status = 'Pending' THEN 1 ELSE 0 END) AS pending_tickets, 
    COUNT(*) AS total_active_tickets 
FROM tickets t 
JOIN agents a ON t.agent_id = a.agent_id 
WHERE t.status IN ('Open', 'Pending') 
GROUP BY a.name, a.team 
ORDER BY total_active_tickets DESC;


-- -------------------------------------------------------------------------
-- Query 35: Ticket Category Distribution by Support Channel
-- -------------------------------------------------------------------------
-- Business Question: Which support channels are preferred for specific types of customer issues?
-- Explanation: Pivot ticket category counts across support channels.
-- Expected Business Insight: Helps optimize channel self-service options (e.g., routing billing queries to Chat).
SELECT 
    tc.category_name, 
    SUM(CASE WHEN sc.channel_name = 'Email' THEN 1 ELSE 0 END) AS email_count, 
    SUM(CASE WHEN sc.channel_name = 'Phone' THEN 1 ELSE 0 END) AS phone_count, 
    SUM(CASE WHEN sc.channel_name = 'Chat' THEN 1 ELSE 0 END) AS chat_count, 
    SUM(CASE WHEN sc.channel_name = 'Web' THEN 1 ELSE 0 END) AS web_count, 
    SUM(CASE WHEN sc.channel_name = 'Social Media' THEN 1 ELSE 0 END) AS social_count, 
    COUNT(*) AS total_tickets 
FROM tickets t 
JOIN ticket_categories tc ON t.category_id = tc.category_id 
JOIN support_channels sc ON t.channel_id = sc.channel_id 
GROUP BY tc.category_name 
ORDER BY total_tickets DESC;


-- =========================================================================
-- SECTION 3 – ADVANCED SQL (20 QUERIES)
-- =========================================================================

-- -------------------------------------------------------------------------
-- Query 36: Agent Efficiency Team-Level Ranking (ROW_NUMBER)
-- -------------------------------------------------------------------------
-- Business Question: Within each support team, how do agents rank by resolution speed?
-- Explanation: Use ROW_NUMBER() partitioned by agent team and ordered by average resolution time.
-- Expected Business Insight: Highlights performance differences within teams, identifying training opportunities.
WITH agent_avg AS (
    SELECT 
        a.team,
        a.name AS agent_name,
        COUNT(t.ticket_id) AS resolved_count,
        AVG(t.resolution_time_minutes) AS avg_res_time
    FROM tickets t
    JOIN agents a ON t.agent_id = a.agent_id
    WHERE t.status IN ('Resolved', 'Closed')
    GROUP BY a.team, a.name
    HAVING resolved_count >= 5
)
SELECT 
    team,
    agent_name,
    ROUND(avg_res_time, 2) AS avg_res_time,
    resolved_count,
    ROW_NUMBER() OVER (PARTITION BY team ORDER BY avg_res_time ASC) AS speed_rank
FROM agent_avg;


-- -------------------------------------------------------------------------
-- Query 37: Regional Ticket Volume Ranking (DENSE_RANK)
-- -------------------------------------------------------------------------
-- Business Question: How do cities within each region rank by overall ticket volume?
-- Explanation: Groups ticket volume by region and city, applying DENSE_RANK() to identify key hubs.
-- Expected Business Insight: Pinpoints specific metropolitan problem hubs without skipping rank sequences.
WITH regional_volumes AS (
    SELECT 
        r.region_name,
        c.city,
        COUNT(t.ticket_id) AS city_ticket_volume
    FROM tickets t
    JOIN customers c ON t.customer_id = c.customer_id
    JOIN regions r ON c.region_id = r.region_id
    GROUP BY r.region_name, c.city
)
SELECT 
    region_name,
    city,
    city_ticket_volume,
    DENSE_RANK() OVER (PARTITION BY region_name ORDER BY city_ticket_volume DESC) AS city_rank
FROM regional_volumes;


-- -------------------------------------------------------------------------
-- Query 38: Product Category Satisfaction Ranking (RANK)
-- -------------------------------------------------------------------------
-- Business Question: How do individual products rank by CSAT within their parent categories?
-- Explanation: Computes average customer ratings and ranks products within their category using RANK().
-- Expected Business Insight: Identifies top-performing products and low-satisfaction outliers in each product family.
WITH product_csat AS (
    SELECT 
        p.category AS product_category,
        p.product_name,
        ROUND(AVG(t.customer_rating), 3) AS avg_csat,
        COUNT(t.ticket_id) AS ticket_count
    FROM tickets t
    JOIN products p ON t.product_id = p.product_id
    WHERE t.status IN ('Resolved', 'Closed') AND t.customer_rating IS NOT NULL
    GROUP BY p.category, p.product_name
)
SELECT 
    product_category,
    product_name,
    avg_csat,
    ticket_count,
    RANK() OVER (PARTITION BY product_category ORDER BY avg_csat DESC) AS csat_rank
FROM product_csat;


-- -------------------------------------------------------------------------
-- Query 39: Running Cumulative Total of Support Tickets
-- -------------------------------------------------------------------------
-- Business Question: What is our cumulative running total of support tickets over time?
-- Explanation: Sums daily ticket volumes sequentially over the historical timeline.
-- Expected Business Insight: Visualizes overall support desk load growth and database storage trends.
WITH daily_tickets AS (
    SELECT 
        DATE(created_date) AS ticket_date,
        COUNT(*) AS daily_volume
    FROM tickets
    GROUP BY ticket_date
)
SELECT 
    ticket_date,
    daily_volume,
    SUM(daily_volume) OVER (ORDER BY ticket_date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS cumulative_tickets
FROM daily_tickets
ORDER BY ticket_date;


-- -------------------------------------------------------------------------
-- Query 40: Rolling 7-Day Moving Average of Daily Ticket Volume
-- -------------------------------------------------------------------------
-- Business Question: What is the smoothed rolling 7-day trend of ticket volume?
-- Explanation: Computes moving average of the current day and preceding 6 days to smooth daily variance.
-- Expected Business Insight: Provides a clear view of support volume trends by smoothing out daily fluctuations.
WITH daily_tickets AS (
    SELECT 
        DATE(created_date) AS ticket_date,
        COUNT(*) AS daily_volume
    FROM tickets
    GROUP BY ticket_date
)
SELECT 
    ticket_date,
    daily_volume,
    ROUND(AVG(daily_volume) OVER (ORDER BY ticket_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW), 2) AS rolling_7_day_avg
FROM daily_tickets
ORDER BY ticket_date;


-- -------------------------------------------------------------------------
-- Query 41: Month-over-Month (MoM) Ticket Volume Growth Rate (LAG)
-- -------------------------------------------------------------------------
-- Business Question: What is the month-over-month percentage change in ticket volume?
-- Explanation: Uses LAG() to compare the current month's volume with the previous month and calculate the change.
-- Expected Business Insight: Pinpoints monthly demand spikes to support budget planning.
WITH monthly_counts AS (
    SELECT 
        DATE_FORMAT(created_date, '%Y-%m') AS ticket_month,
        COUNT(*) AS ticket_volume
    FROM tickets
    GROUP BY ticket_month
)
SELECT 
    ticket_month,
    ticket_volume,
    LAG(ticket_volume, 1) OVER (ORDER BY ticket_month) AS prev_month_volume,
    ROUND(((ticket_volume - LAG(ticket_volume, 1) OVER (ORDER BY ticket_month)) / 
           LAG(ticket_volume, 1) OVER (ORDER BY ticket_month)) * 100, 2) AS mom_growth_pct
FROM monthly_counts
ORDER BY ticket_month;


-- -------------------------------------------------------------------------
-- Query 42: Pareto Analysis (80/20 Rule) on Ticket Categories
-- -------------------------------------------------------------------------
-- Business Question: Which core categories account for 80% of our total ticket volume?
-- Explanation: Calculates cumulative percentage share of ticket volume by category.
-- Expected Business Insight: Highlights key issue categories to address for maximum support reduction.
WITH category_counts AS (
    SELECT 
        tc.category_name,
        COUNT(*) AS ticket_volume
    FROM tickets t
    JOIN ticket_categories tc ON t.category_id = tc.category_id
    GROUP BY tc.category_name
),
cumulative_vol AS (
    SELECT 
        category_name,
        ticket_volume,
        SUM(ticket_volume) OVER (ORDER BY ticket_volume DESC ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS cumulative_volume,
        SUM(ticket_volume) OVER () AS total_volume
    FROM category_counts
)
SELECT 
    category_name,
    ticket_volume,
    ROUND((ticket_volume / total_volume) * 100, 2) AS individual_share_pct,
    ROUND((cumulative_volume / total_volume) * 100, 2) AS cumulative_share_pct,
    CASE 
        WHEN (cumulative_volume / total_volume) <= 0.80 THEN 'Core 80% Drivers' 
        ELSE 'Tail 20% Issues' 
    END AS pareto_classification
FROM cumulative_vol
ORDER BY ticket_volume DESC;


-- -------------------------------------------------------------------------
-- Query 43: Customer Segmentation by Frequency and Satisfaction
-- -------------------------------------------------------------------------
-- Business Question: How are our customers segmented by ticket frequency and satisfaction?
-- Explanation: Combines submission counts and ratings to classify users into risk profiles.
-- Expected Business Insight: Identifies at-risk power users requiring proactive customer success outreach.
WITH customer_summary AS (
    SELECT 
        t.customer_id,
        c.name AS customer_name,
        COUNT(t.ticket_id) AS ticket_frequency,
        ROUND(AVG(t.customer_rating), 2) AS avg_rating,
        ROUND(AVG(t.resolution_time_minutes), 1) AS avg_resolution_time
    FROM tickets t
    JOIN customers c ON t.customer_id = c.customer_id
    GROUP BY t.customer_id, c.name
)
SELECT 
    customer_id,
    customer_name,
    ticket_frequency,
    avg_rating,
    avg_resolution_time,
    CASE 
        WHEN ticket_frequency >= 4 AND avg_rating <= 2.5 THEN 'At-Risk Escalator (High Frequency / Low CSAT)'
        WHEN ticket_frequency >= 4 AND avg_rating > 2.5 THEN 'Loyal Customer (High Frequency / Good CSAT)'
        WHEN ticket_frequency BETWEEN 2 AND 3 AND avg_rating <= 2.5 THEN 'Dissatisfied Repeat Customer'
        WHEN ticket_frequency BETWEEN 2 AND 3 AND avg_rating > 2.5 THEN 'Standard Repeat Customer'
        ELSE 'One-time Requester'
    END AS customer_segment
FROM customer_summary
ORDER BY ticket_frequency DESC, avg_rating ASC
LIMIT 20;


-- -------------------------------------------------------------------------
-- Query 44: Top 10 Longest Ticket Resolution Speed Runs
-- -------------------------------------------------------------------------
-- Business Question: Which 10 tickets took the longest to resolve, and who was involved?
-- Explanation: Orders resolved tickets descending by resolution minutes, exposing details.
-- Expected Business Insight: Critical root-cause drill-down into extreme service failures.
SELECT 
    t.ticket_id,
    c.name AS customer_name,
    p.product_name,
    tc.category_name,
    a.name AS agent_name,
    t.priority,
    t.resolution_time_minutes,
    ROUND(t.resolution_time_minutes / 60.0, 2) AS resolution_hours,
    t.customer_rating
FROM tickets t
JOIN customers c ON t.customer_id = c.customer_id
JOIN products p ON t.product_id = p.product_id
JOIN ticket_categories tc ON t.category_id = tc.category_id
JOIN agents a ON t.agent_id = a.agent_id
WHERE t.status IN ('Resolved', 'Closed')
ORDER BY t.resolution_time_minutes DESC
LIMIT 10;


-- -------------------------------------------------------------------------
-- Query 45: SLA Breach Trend Analysis by Month
-- -------------------------------------------------------------------------
-- Business Question: What is the monthly trend of our SLA breach rates?
-- Explanation: Tracks compliant vs breached counts month-by-month and calculates rate changes.
-- Expected Business Insight: Shows whether operational changes are successfully reducing SLA breaches.
WITH monthly_sla_status AS (
    SELECT 
        DATE_FORMAT(created_date, '%Y-%m') AS created_month,
        SUM(CASE 
            WHEN priority = 'Urgent' AND resolution_time_minutes <= 180 THEN 1
            WHEN priority = 'High' AND resolution_time_minutes <= 360 THEN 1
            WHEN priority = 'Medium' AND resolution_time_minutes <= 1440 THEN 1
            WHEN priority = 'Low' AND resolution_time_minutes <= 2880 THEN 1
            ELSE 0 
        END) AS compliant_count,
        SUM(CASE 
            WHEN (priority = 'Urgent' AND resolution_time_minutes > 180) OR
                 (priority = 'High' AND resolution_time_minutes > 360) OR
                 (priority = 'Medium' AND resolution_time_minutes > 1440) OR
                 (priority = 'Low' AND resolution_time_minutes > 2880) THEN 1
            ELSE 0 
        END) AS breached_count,
        COUNT(*) AS total_closed_tickets
    FROM tickets
    WHERE status IN ('Resolved', 'Closed') AND resolution_time_minutes IS NOT NULL
    GROUP BY created_month
)
SELECT 
    created_month,
    total_closed_tickets,
    compliant_count,
    breached_count,
    ROUND((breached_count / total_closed_tickets) * 100, 2) AS breach_rate_pct,
    LAG(ROUND((breached_count / total_closed_tickets) * 100, 2)) OVER (ORDER BY created_month) AS prev_month_breach_rate,
    ROUND(ROUND((breached_count / total_closed_tickets) * 100, 2) - 
          LAG(ROUND((breached_count / total_closed_tickets) * 100, 2)) OVER (ORDER BY created_month), 2) AS breach_rate_change
FROM monthly_sla_status
ORDER BY created_month;


-- -------------------------------------------------------------------------
-- Query 46: Agent Performance Quartiles (NTILE)
-- -------------------------------------------------------------------------
-- Business Question: How are our agents distributed into performance quartiles based on CSAT?
-- Explanation: Divides agents with 10+ closed tickets into 4 quartiles using NTILE(4).
-- Expected Business Insight: Structured segmentation of agents to target training and reward high performers.
WITH agent_csat AS (
    SELECT 
        agent_id,
        ROUND(AVG(customer_rating), 3) AS avg_rating,
        COUNT(*) AS ticket_count
    FROM tickets
    WHERE status IN ('Resolved', 'Closed') AND customer_rating IS NOT NULL
    GROUP BY agent_id
    HAVING ticket_count >= 10
)
SELECT 
    ac.agent_id,
    a.name AS agent_name,
    a.team AS agent_team,
    ac.avg_rating,
    ac.ticket_count,
    NTILE(4) OVER (ORDER BY ac.avg_rating DESC) AS csat_quartile
FROM agent_csat ac
JOIN agents a ON ac.agent_id = a.agent_id
ORDER BY csat_quartile, avg_rating DESC;


-- -------------------------------------------------------------------------
-- Query 47: CSAT Gap Analysis (Agent vs Region Average)
-- -------------------------------------------------------------------------
-- Business Question: Which agents score significantly below their regional CSAT average?
-- Explanation: Uses window averages to compare an agent's CSAT with their regional baseline.
-- Expected Business Insight: Highlights localized performance gaps while controlling for regional bias.
WITH agent_region_csat AS (
    SELECT 
        a.agent_id,
        a.name AS agent_name,
        a.team AS agent_team,
        r.region_id,
        r.region_name,
        AVG(t.customer_rating) AS agent_avg_csat,
        AVG(AVG(t.customer_rating)) OVER (PARTITION BY r.region_id) AS regional_avg_csat
    FROM tickets t
    JOIN agents a ON t.agent_id = a.agent_id
    JOIN regions r ON a.region_id = r.region_id
    WHERE t.status IN ('Resolved', 'Closed') AND t.customer_rating IS NOT NULL
    GROUP BY a.agent_id, a.name, a.team, r.region_id, r.region_name
)
SELECT 
    region_name,
    agent_team,
    agent_name,
    ROUND(agent_avg_csat, 2) AS agent_csat,
    ROUND(regional_avg_csat, 2) AS regional_avg_csat,
    ROUND(agent_avg_csat - regional_avg_csat, 2) AS csat_gap
FROM agent_region_csat
ORDER BY csat_gap ASC;


-- -------------------------------------------------------------------------
-- Query 48: First-Contact Resolution (FCR) Rate by Channel
-- -------------------------------------------------------------------------
-- Business Question: What is the First-Contact Resolution (FCR) rate for each channel?
-- Explanation: Measures the percentage of tickets resolved in under 30 minutes.
-- Expected Business Insight: Highlights self-service and real-time support effectiveness.
WITH channel_fcr_status AS (
    SELECT 
        channel_id,
        COUNT(*) AS total_resolved_tickets,
        SUM(CASE WHEN resolution_time_minutes <= 30 THEN 1 ELSE 0 END) AS fcr_resolved_tickets
    FROM tickets
    WHERE status IN ('Resolved', 'Closed') AND resolution_time_minutes IS NOT NULL
    GROUP BY channel_id
)
SELECT 
    sc.channel_name,
    cfs.total_resolved_tickets,
    cfs.fcr_resolved_tickets,
    ROUND((cfs.fcr_resolved_tickets / cfs.total_resolved_tickets) * 100, 2) AS fcr_rate_pct
FROM channel_fcr_status cfs
JOIN support_channels sc ON cfs.channel_id = sc.channel_id
ORDER BY fcr_rate_pct DESC;


-- -------------------------------------------------------------------------
-- Query 49: Gaps and Islands Analysis - Customers with Consecutive Ticket Submissions
-- -------------------------------------------------------------------------
-- Business Question: Which customers submitted support requests on consecutive days?
-- Explanation: Leverages LAG() to identify sequential daily submissions from the same user.
-- Expected Business Insight: Signals critical, unresolved issues requiring rapid intervention.
WITH customer_tickets AS (
    SELECT DISTINCT
        customer_id,
        DATE(created_date) AS ticket_date
    FROM tickets
),
lagged_tickets AS (
    SELECT 
        customer_id,
        ticket_date,
        LAG(ticket_date, 1) OVER (PARTITION BY customer_id ORDER BY ticket_date) AS prev_date
    FROM customer_tickets
)
SELECT 
    lt.customer_id,
    c.name AS customer_name,
    lt.ticket_date,
    lt.prev_date,
    DATEDIFF(lt.ticket_date, lt.prev_date) AS days_between_tickets
FROM lagged_tickets lt
JOIN customers c ON lt.customer_id = c.customer_id
WHERE DATEDIFF(lt.ticket_date, lt.prev_date) = 1
ORDER BY lt.customer_id, lt.ticket_date;


-- -------------------------------------------------------------------------
-- Query 50: SLA Breach Risk Matrix (Risk Assessment for Open/Pending Tickets)
-- -------------------------------------------------------------------------
-- Business Question: Which active tickets are at risk of breaching their SLA?
-- Explanation: Compares elapsed time (using 2026-07-01 12:00:00 as current time) against priority SLA limits.
-- Expected Business Insight: Live operational risk matrix to guide priority routing for the support team.
WITH active_tickets AS (
    SELECT 
        t.ticket_id,
        t.priority,
        t.created_date,
        TIMESTAMPDIFF(MINUTE, t.created_date, '2026-07-01 12:00:00') AS elapsed_minutes,
        CASE 
            WHEN t.priority = 'Urgent' THEN 180
            WHEN t.priority = 'High' THEN 360
            WHEN t.priority = 'Medium' THEN 1440
            WHEN t.priority = 'Low' THEN 2880
            ELSE 1440
        END AS sla_allowance_minutes
    FROM tickets t
    WHERE t.status IN ('Open', 'Pending')
)
SELECT 
    ticket_id,
    priority,
    created_date,
    elapsed_minutes,
    sla_allowance_minutes,
    (sla_allowance_minutes - elapsed_minutes) AS minutes_remaining,
    CASE 
        WHEN elapsed_minutes >= sla_allowance_minutes THEN 'CRITICAL (BREACHED)'
        WHEN elapsed_minutes >= (sla_allowance_minutes * 0.8) THEN 'HIGH RISK (80%+ SLA elapsed)'
        WHEN elapsed_minutes >= (sla_allowance_minutes * 0.5) THEN 'MEDIUM RISK (50%-80% SLA elapsed)'
        ELSE 'LOW RISK (<50% SLA elapsed)'
    END AS risk_tier
FROM active_tickets
ORDER BY minutes_remaining ASC;


-- -------------------------------------------------------------------------
-- Query 51: Product Performance Tiering
-- -------------------------------------------------------------------------
-- Business Question: How do products classify into performance tiers based on volume and CSAT?
-- Explanation: Segregates products into tiers based on average CSAT and ticket volume benchmarks.
-- Expected Business Insight: Highlights star products and those requiring immediate design adjustments.
WITH product_stats AS (
    SELECT 
        product_id,
        COUNT(*) AS ticket_volume,
        AVG(customer_rating) AS avg_csat
    FROM tickets
    WHERE status IN ('Resolved', 'Closed') AND customer_rating IS NOT NULL
    GROUP BY product_id
),
median_stats AS (
    SELECT 
        AVG(ticket_volume) AS median_volume,
        AVG(avg_csat) AS median_csat
    FROM product_stats
)
SELECT 
    p.product_name,
    ps.ticket_volume,
    ROUND(ps.avg_csat, 2) AS avg_csat,
    ROUND(ms.median_volume, 1) AS median_volume_benchmark,
    ROUND(ms.median_csat, 2) AS median_csat_benchmark,
    CASE 
        WHEN ps.ticket_volume >= ms.median_volume AND ps.avg_csat >= ms.median_csat THEN 'Star Product (High Volume / Great CSAT)'
        WHEN ps.ticket_volume >= ms.median_volume AND ps.avg_csat < ms.median_csat THEN 'Operational Concern (High Volume / Low CSAT)'
        WHEN ps.ticket_volume < ms.median_volume AND ps.avg_csat >= ms.median_csat THEN 'Niche Success (Low Volume / Great CSAT)'
        ELSE 'Critical Attention (Low Volume / Low CSAT)'
    END AS product_tier
FROM product_stats ps
JOIN products p ON ps.product_id = p.product_id
CROSS JOIN median_stats ms
ORDER BY ps.ticket_volume DESC;


-- -------------------------------------------------------------------------
-- Query 52: Team Resolution Speeds vs Regional Baselines
-- -------------------------------------------------------------------------
-- Business Question: How do team resolution speeds compare with their regional baseline averages?
-- Explanation: Measures performance variance between team resolution averages and regional averages.
-- Expected Business Insight: Identifies team inefficiencies while adjusting for regional differences.
WITH team_avg_resolution AS (
    SELECT 
        a.team AS agent_team,
        a.region_id,
        AVG(t.resolution_time_minutes) AS team_avg_res_time
    FROM tickets t
    JOIN agents a ON t.agent_id = a.agent_id
    WHERE t.status IN ('Resolved', 'Closed') AND t.resolution_time_minutes IS NOT NULL
    GROUP BY a.team, a.region_id
),
regional_baseline AS (
    SELECT 
        r.region_id,
        r.region_name,
        AVG(t.resolution_time_minutes) AS regional_avg_res_time
    FROM tickets t
    JOIN customers c ON t.customer_id = c.customer_id
    JOIN regions r ON c.region_id = r.region_id
    WHERE t.status IN ('Resolved', 'Closed') AND t.resolution_time_minutes IS NOT NULL
    GROUP BY r.region_id, r.region_name
)
SELECT 
    rb.region_name,
    tar.agent_team,
    ROUND(tar.team_avg_res_time, 1) AS team_avg_resolution_minutes,
    ROUND(rb.regional_avg_res_time, 1) AS regional_baseline_minutes,
    ROUND(tar.team_avg_res_time - rb.regional_avg_res_time, 1) AS performance_variance_minutes,
    CASE 
        WHEN tar.team_avg_res_time < rb.regional_avg_res_time THEN 'OUTPERFORMING (Faster)'
        ELSE 'UNDERPERFORMING (Slower)'
    END AS status_indicator
FROM team_avg_resolution tar
JOIN regional_baseline rb ON tar.region_id = rb.region_id
ORDER BY rb.region_name, performance_variance_minutes ASC;


-- -------------------------------------------------------------------------
-- Query 53: Highest Peak Support Hours by Channel
-- -------------------------------------------------------------------------
-- Business Question: What are the peak ticket submission hours for each support channel?
-- Explanation: Ranks ticket creation hours by volume within each support channel.
-- Expected Business Insight: Enables precise staff shifts to handle peak inquiry windows.
WITH channel_hourly_vol AS (
    SELECT 
        channel_id,
        HOUR(created_date) AS created_hour,
        COUNT(*) AS hourly_ticket_count
    FROM tickets
    GROUP BY channel_id, created_hour
),
ranked_hours AS (
    SELECT 
        channel_id,
        created_hour,
        hourly_ticket_count,
        ROW_NUMBER() OVER (PARTITION BY channel_id ORDER BY hourly_ticket_count DESC) AS hour_rank
    FROM channel_hourly_vol
)
SELECT 
    sc.channel_name,
    rh.created_hour AS peak_hour_24h,
    CONCAT(
        CASE 
            WHEN rh.created_hour = 0 THEN '12 AM'
            WHEN rh.created_hour = 12 THEN '12 PM'
            WHEN rh.created_hour > 12 THEN CONCAT(rh.created_hour - 12, ' PM')
            ELSE CONCAT(rh.created_hour, ' AM')
        END
    ) AS peak_hour_formatted,
    rh.hourly_ticket_count,
    rh.hour_rank
FROM ranked_hours rh
JOIN support_channels sc ON rh.channel_id = sc.channel_id
WHERE rh.hour_rank <= 3
ORDER BY sc.channel_name, rh.hour_rank;


-- -------------------------------------------------------------------------
-- Query 54: Regional CSAT Bottom Outliers Audit
-- -------------------------------------------------------------------------
-- Business Question: What are the worst support failures in each region?
-- Explanation: Identifies the lowest CSAT and longest resolution tickets per region.
-- Expected Business Insight: Highlights key customer experience failures for senior management review.
WITH worst_regional_tickets AS (
    SELECT 
        r.region_id,
        r.region_name,
        t.ticket_id,
        c.name AS customer_name,
        t.resolution_time_minutes,
        t.customer_rating,
        ROW_NUMBER() OVER (PARTITION BY r.region_id ORDER BY t.customer_rating ASC, t.resolution_time_minutes DESC) AS ranking_within_region
    FROM tickets t
    JOIN customers c ON t.customer_id = c.customer_id
    JOIN regions r ON c.region_id = r.region_id
    WHERE t.status IN ('Resolved', 'Closed') AND t.customer_rating IS NOT NULL
)
SELECT 
    region_name,
    ticket_id,
    customer_name,
    customer_rating,
    resolution_time_minutes,
    ROUND(resolution_time_minutes / 60.0, 1) AS resolution_hours
FROM worst_regional_tickets
WHERE ranking_within_region = 1
ORDER BY customer_rating ASC, resolution_time_minutes DESC;


-- -------------------------------------------------------------------------
-- Query 55: Customer Join Cohort Loyalty and Ticket Volume Metrics
-- -------------------------------------------------------------------------
-- Business Question: How does ticket frequency compare across customer sign-up cohorts?
-- Explanation: Examines customer loyalty and support engagement by registration cohort.
-- Expected Business Insight: Measures early product friction versus mature product reliability.
WITH customer_cohorts AS (
    SELECT 
        customer_id,
        DATE_FORMAT(join_date, '%Y-%m') AS join_cohort,
        region_id
    FROM customers
),
cohort_ticket_summary AS (
    SELECT 
        cc.join_cohort,
        r.region_name,
        COUNT(DISTINCT cc.customer_id) AS total_cohort_customers,
        COUNT(t.ticket_id) AS total_submitted_tickets,
        ROUND(COUNT(t.ticket_id) / COUNT(DISTINCT cc.customer_id), 2) AS ticket_frequency_per_customer
    FROM customer_cohorts cc
    JOIN regions r ON cc.region_id = r.region_id
    LEFT JOIN tickets t ON cc.customer_id = t.customer_id
    GROUP BY cc.join_cohort, r.region_name
)
SELECT 
    join_cohort,
    region_name,
    total_cohort_customers,
    total_submitted_tickets,
    ticket_frequency_per_customer,
    RANK() OVER (PARTITION BY join_cohort ORDER BY ticket_frequency_per_customer DESC) AS regional_frequency_rank
FROM cohort_ticket_summary
ORDER BY join_cohort, regional_frequency_rank;
