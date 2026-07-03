# InsightDesk - Customer Support Analytics Platform
## Sprint 7: SQL Business Analysis Workbook Summary

This document organizes the **55 SQL Queries** designed for the customer support warehouse to answer real-world business and operational questions. The queries are split into three difficulty levels to facilitate a structured deep-dive into operational data.

---

## Section 1: Basic SQL (15 Queries)

### 1. Total Support Tickets Count
* **Business Question:** What is the total volume of support tickets registered?
* **Explanation:** Counts all rows in the `tickets` fact table.
* **Expected Business Insight:** Serves as the primary metric for overall customer service activity.

### 2. Open Tickets Count
* **Business Question:** How many support tickets are currently open in the active backlog?
* **Explanation:** Filters where `status = 'Open'`.
* **Expected Business Insight:** Measures the current active backlog that requires immediate attention from agents.

### 3. Closed or Resolved Tickets Count
* **Business Question:** How many support tickets have been successfully closed or resolved?
* **Explanation:** Filters where `status IN ('Closed', 'Resolved')`.
* **Expected Business Insight:** Indicates historical volume of issues successfully addressed.

### 4. Pending Tickets Count
* **Business Question:** How many support tickets are currently pending action from third parties or customers?
* **Explanation:** Filters where `status = 'Pending'`.
* **Expected Business Insight:** Reveals bottlenecks where tickets are blocked, often awaiting customer feedback.

### 5. Tickets by Product
* **Business Question:** Which products generate the highest volume of support tickets?
* **Explanation:** Groups and counts tickets by product name, ordered descending.
* **Expected Business Insight:** Pinpoints products triggering the most friction, helping target software updates or product design changes.

### 6. Tickets by Region
* **Business Question:** Where are our support requests geographically concentrated?
* **Explanation:** Joins customer demographics with regional boundaries to count tickets.
* **Expected Business Insight:** Helps with workforce planning and scheduling shifts based on regional demand.

### 7. Tickets by Support Channel
* **Business Question:** Which support channels are most preferred by customers?
* **Explanation:** Groups ticket volume by channel name.
* **Expected Business Insight:** Helps allocate resources across Live Chat, Phone, Email, Web, and Social Media.

### 8. Tickets by Ticket Category
* **Business Question:** What are the root causes or core categories of customer inquiries?
* **Explanation:** Joins tickets with ticket categories to group counts.
* **Expected Business Insight:** Identifies high-level topics (e.g., Billing, Login issues, Technical bugs) that require process changes.

### 9. Tickets by Priority
* **Business Question:** What is the distribution of ticket priorities in our queue?
* **Explanation:** Groups by priority and orders using a custom priority hierarchy ('Low', 'Medium', 'High', 'Urgent').
* **Expected Business Insight:** Provides visibility into the severity distribution of issues, guiding prioritization.

### 10. Average Customer Satisfaction Rating (CSAT)
* **Business Question:** What is our overall Customer Satisfaction (CSAT) rating on resolved issues?
* **Explanation:** Averages rating scores for resolved/closed tickets.
* **Expected Business Insight:** Measures overall support quality.

### 11. Average Resolution Time in Minutes
* **Business Question:** On average, how long does it take to resolve a support ticket?
* **Explanation:** Calculates the average resolution time in minutes for resolved/closed cases.
* **Expected Business Insight:** Core efficiency metric to track response times and team throughput.

### 12. Customer Gender Distribution
* **Business Question:** What is the demographic gender split of our customer base?
* **Explanation:** Groups customers by gender, filling null values with 'Unknown'.
* **Expected Business Insight:** Offers demographic insights for personalized marketing and support.

### 13. Average Customer Age
* **Business Question:** What is the average age of our customer base?
* **Explanation:** Calculates the average of the customer age field.
* **Expected Business Insight:** Helps tailor user interface designs and customer engagement strategies.

### 14. Active Agents Count
* **Business Question:** How many support agents are registered on the platform?
* **Explanation:** Counts the total number of records in the `agents` table.
* **Expected Business Insight:** Helps monitor workforce size supporting customer accounts.

### 15. Total Unique Customers Serviced
* **Business Question:** How many unique customers have filed support tickets?
* **Explanation:** Counts unique customer IDs present in the `tickets` table.
* **Expected Business Insight:** Shows the breadth of customers requiring active support.

---

## Section 2: Intermediate SQL (20 Queries)

### 16. Monthly Ticket Trends
* **Business Question:** How is the ticket volume trending month-over-month?
* **Explanation:** Groups ticket counts by creation year and month.
* **Expected Business Insight:** Identifies seasonal spikes to optimize staffing schedules throughout the year.

### 17. Region Performance Summary
* **Business Question:** How do regions compare in terms of ticket volume, resolution speed, and satisfaction?
* **Explanation:** Joins customers and regions to aggregate ticket counts, average resolution times, and CSAT.
* **Expected Business Insight:** Pinpoints regional bottlenecks (e.g., slow response times or low satisfaction scores) to target improvements.

### 18. Product Performance Metrics
* **Business Question:** Which specific products exhibit the highest volume of issues and lowest CSAT?
* **Explanation:** Groups ticket volume and ratings by product name.
* **Expected Business Insight:** Identifies product lines with reliability or usability issues.

### 19. Agent Performance Audit
* **Business Question:** Who are our top-performing agents based on volume and CSAT?
* **Explanation:** Groups performance by agent, filtering for agents with 5+ resolved tickets.
* **Expected Business Insight:** Identifies top performers for rewards or mentoring roles, and highlights agents needing support.

### 20. SLA Compliance Rate by Priority
* **Business Question:** What is our Service Level Agreement (SLA) compliance rate across different priorities?
* **Explanation:** Compares resolution time to priority thresholds: Urgent (3h), High (6h), Medium (24h), Low (48h).
* **Expected Business Insight:** Highlights SLA breaches in high-priority tickets, which represent the greatest risk.

### 21. Overall SLA Compliance Rate
* **Business Question:** What is the overall percentage of tickets meeting SLA requirements?
* **Explanation:** Calculates the percentage of SLA-compliant tickets of all priorities.
* **Expected Business Insight:** High-level executive KPI to report on support desk efficiency.

### 22. Escalation Rate by Category
* **Business Question:** Which support categories require the most high-severity escalations?
* **Explanation:** Measures the ratio of High or Urgent priority tickets within each ticket category.
* **Expected Business Insight:** Identifies complex topics (e.g. system downtime) that drive critical escalations.

### 23. Average Rating by Product Category
* **Business Question:** What is the customer sentiment across our distinct product categories?
* **Explanation:** Joins tickets and products to average rating across higher-level product categories.
* **Expected Business Insight:** Helps determine if hardware, software, or subscription products trigger low satisfaction.

### 24. Average Rating by Customer Region
* **Business Question:** Are customers in specific regions systematically more satisfied or frustrated?
* **Explanation:** Joins tickets, customers, and regions to analyze CSAT by geography.
* **Expected Business Insight:** Highlights localized support issues or regional satisfaction differences.

### 25. Average Resolution Time by Ticket Category
* **Business Question:** Which ticket categories take the longest time to resolve?
* **Explanation:** Compute the average duration in minutes for each category line.
* **Expected Business Insight:** Identifies complex issue types that create bottleneck risks.

### 26. Top Customers by Ticket Volume
* **Business Question:** Who are our top 10 most active customers in terms of ticket submissions?
* **Explanation:** Aggregates total ticket submissions grouped by customer.
* **Expected Business Insight:** Pinpoints accounts experiencing chronic issues, allowing customer success to proactively reach out.

### 27. Repeat Customers Identification
* **Business Question:** Who are the customers submitting more than one ticket, and what is their volume?
* **Explanation:** Use HAVING to filter for customer ticket counts greater than 1.
* **Expected Business Insight:** Highlights customer retention risks; repeated complaints indicate unresolved underlying issues.

### 28. Channel Effectiveness Summary
* **Business Question:** How do our support channels compare on volume, speed, and CSAT?
* **Explanation:** Calculates support metrics partitioned by support channel.
* **Expected Business Insight:** Guides multi-channel positioning (e.g. encouraging Chat over Email for faster resolution).

### 29. Weekday vs Weekend Ticket Volume Comparison
* **Business Question:** Does support volume differ significantly on weekdays versus weekends?
* **Explanation:** Segregates ticket creation dates into Weekday (Mon-Fri) and Weekend (Sat-Sun) to evaluate averages.
* **Expected Business Insight:** Optimizes weekend shift planning to balance costs and response times.

### 30. Monthly Ticket Volume Growth Rate (Aggregate View)
* **Business Question:** What is our monthly ticket intake growth profile?
* **Explanation:** Compares ticket counts over sequential calendar months.
* **Expected Business Insight:** Shows growth trend of support demand to inform capacity planning.

### 31. Complaint Distribution across Priorities and Categories
* **Business Question:** What is the matrix distribution of tickets by category and priority?
* **Explanation:** Pivots ticket counts of priorities across categories.
* **Expected Business Insight:** Highlights categories driving high-urgency incidents.

### 32. System Error and Bug Report Keyword Search
* **Business Question:** What percentage of tickets indicate system errors, crashes, or bugs?
* **Explanation:** Scans unstructured descriptions using text pattern matching for keywords like 'bug' or 'error'.
* **Expected Business Insight:** Helps engineering prioritize bug fixes by showing which systems trigger the most errors.

### 33. Critical Escalation Failures (High/Urgent priority with CSAT 1/2)
* **Business Question:** Which high-priority escalations failed to satisfy customers?
* **Explanation:** Finds resolved/closed High/Urgent tickets that received CSAT score 1 or 2.
* **Expected Business Insight:** Directs QA team to review severe support failures for root cause analysis.

### 34. Agent Workload Analysis
* **Business Question:** What is the current workload of active (Open/Pending) tickets per agent?
* **Explanation:** Sums active tickets per agent.
* **Expected Business Insight:** Helps redistribute workload to prevent agent burnout and response delays.

### 35. Ticket Category Distribution by Support Channel
* **Business Question:** Which support channels are preferred for specific types of customer issues?
* **Explanation:** Pivots ticket category counts across support channels.
* **Expected Business Insight:** Helps optimize channel routing (e.g., routing billing queries to chat).

---

## Section 3: Advanced SQL (20 Queries)

### 36. Agent Efficiency Team-Level Ranking (`ROW_NUMBER`)
* **Business Question:** Within each support team, how do agents rank by resolution speed?
* **Explanation:** Computes average resolution time per agent and applies `ROW_NUMBER()` partitioned by team.
* **Expected Business Insight:** Identifies top performers and coaching needs within each team.

### 37. Regional Ticket Volume Ranking (`DENSE_RANK`)
* **Business Question:** How do cities within each region rank by overall ticket volume?
* **Explanation:** Uses `DENSE_RANK()` on city ticket volume partitioned by region name.
* **Expected Business Insight:** Pinpoints specific metropolitan problem hubs without skipping rank sequences.

### 38. Product Category Satisfaction Ranking (`RANK`)
* **Business Question:** How do individual products rank by CSAT within their parent categories?
* **Explanation:** Computes average customer ratings and ranks products within their category using `RANK()`.
* **Expected Business Insight:** Identifies top-performing products and low-satisfaction outliers in each product family.

### 39. Running Cumulative Total of Support Tickets
* **Business Question:** What is our cumulative running total of support tickets over time?
* **Explanation:** Sums daily ticket volumes sequentially over the historical timeline.
* **Expected Business Insight:** Visualizes overall support desk load growth and database storage trends.

### 40. Rolling 7-Day Moving Average of Daily Ticket Volume
* **Business Question:** What is the smoothed rolling 7-day trend of ticket volume?
* **Explanation:** Computes moving average of the current day and preceding 6 days to smooth daily variance.
* **Expected Business Insight:** Helps manage staffing by smoothing out day-of-week noise to see clear volume trends.

### 41. Month-over-Month (MoM) Ticket Volume Growth Rate (LAG)
* **Business Question:** What is the month-over-month percentage change in ticket volume?
* **Explanation:** Uses `LAG()` to compare the current month's volume with the previous month and calculate the change.
* **Expected Business Insight:** Pinpoints monthly demand spikes to support budget planning.

### 42. Pareto Analysis (80/20 Rule) on Ticket Categories
* **Business Question:** Which core categories account for 80% of our total ticket volume?
* **Explanation:** Calculates cumulative percentage share of ticket volume by category.
* **Expected Business Insight:** Highlights key issue categories to address for maximum support reduction.

### 43. Customer Segmentation by Frequency and Satisfaction
* **Business Question:** How are our customers segmented by ticket frequency and satisfaction?
* **Explanation:** Combines submission counts and ratings to classify users into risk profiles.
* **Expected Business Insight:** Identifies at-risk power users requiring proactive customer success outreach.

### 44. Top 10 Longest Ticket Resolution Speed Runs
* **Business Question:** Which 10 tickets took the longest to resolve, and who was involved?
* **Explanation:** Orders resolved tickets descending by resolution minutes, exposing details.
* **Expected Business Insight:** Critical root-cause drill-down into extreme service failures.

### 45. SLA Breach Trend Analysis by Month
* **Business Question:** What is the monthly trend of our SLA breach rates?
* **Explanation:** Tracks compliant vs breached counts month-by-month and calculates rate changes.
* **Expected Business Insight:** Shows whether operational changes are successfully reducing SLA breaches.

### 46. Agent Performance Quartiles (NTILE)
* **Business Question:** How are our agents distributed into performance quartiles based on CSAT?
* **Explanation:** Divides agents with 10+ closed tickets into 4 quartiles using `NTILE(4)`.
* **Expected Business Insight:** Structured segmentation of agents to target training and reward high performers.

### 47. CSAT Gap Analysis (Agent vs Region Average)
* **Business Question:** Which agents score significantly below their regional CSAT average?
* **Explanation:** Uses window averages to compare an agent's CSAT with their regional baseline.
* **Expected Business Insight:** Highlights localized performance gaps while controlling for regional bias.

### 48. First-Contact Resolution (FCR) Rate by Channel
* **Business Question:** What is the First-Contact Resolution (FCR) rate for each channel?
* **Explanation:** Measures the percentage of tickets resolved in under 30 minutes.
* **Expected Business Insight:** Highlights self-service and real-time support effectiveness.

### 49. Gaps and Islands Analysis - Customers with Consecutive Ticket Submissions
* **Business Question:** Which customers submitted support requests on consecutive days?
* **Explanation:** Leverages `LAG()` to identify sequential daily submissions from the same user.
* **Expected Business Insight:** Signals critical, unresolved issues requiring rapid intervention.

### 50. SLA Breach Risk Matrix (Risk Assessment for Open/Pending Tickets)
* **Business Question:** Which active tickets are at risk of breaching their SLA?
* **Explanation:** Compares elapsed time (using 2026-07-01 12:00:00 as current time) against priority SLA limits.
* **Expected Business Insight:** Live operational risk matrix to guide priority routing for the support team.

### 51. Product Performance Tiering
* **Business Question:** How do products classify into performance tiers based on volume and CSAT?
* **Explanation:** Segregates products into tiers based on average CSAT and ticket volume benchmarks.
* **Expected Business Insight:** Highlights star products and those requiring immediate design adjustments.

### 52. Team Resolution Speeds vs Regional Baselines
* **Business Question:** How do team resolution speeds compare with their regional baseline averages?
* **Explanation:** Measures performance variance between team resolution averages and regional averages.
* **Expected Business Insight:** Identifies team inefficiencies while adjusting for regional differences.

### 53. Highest Peak Support Hours by Channel
* **Business Question:** What are the peak ticket submission hours for each support channel?
* **Explanation:** Ranks ticket creation hours by volume within each support channel.
* **Expected Business Insight:** Enables precise staff shifts to handle peak inquiry windows.

### 54. Regional CSAT Bottom Outliers Audit
* **Business Question:** What are the worst support failures in each region?
* **Explanation:** Identifies the lowest CSAT and longest resolution tickets per region.
* **Expected Business Insight:** Highlights key customer experience failures for senior management review.

### 55. Customer Join Cohort Loyalty and Ticket Volume Metrics
* **Business Question:** How does ticket frequency compare across customer sign-up cohorts?
* **Explanation:** Examines customer loyalty and support engagement by registration cohort.
* **Expected Business Insight:** Measures early product friction versus mature product reliability.
