# SPRINT 7: ENTERPRISE SQL REFERENCE & DATA ANALYST INTERVIEW PREPARATION GUIDE
**Project:** InsightDesk – Customer Support Analytics Platform  
**Author:** Senior Business Data Analyst  
**Date:** July 2, 2026  

---

## Part 1: SQL Cheat Sheet & Query Optimization Guide

### 1. Modern JOIN Syntax & Performance Best Practices
* **INNER JOIN:** Only returns matching records from both tables. Use for strict associations.
* **LEFT JOIN:** Returns all records from the left table and matched records from the right. Critical for finding missing data (unassigned agents, or customers with zero tickets).
* **Optimization:** Always join on indexed foreign keys. Avoid joining on unstructured string fields (e.g. joining on name rather than `agent_id`).

### 2. Window Functions & Analytical Partitioning
Window functions perform calculations across a set of table rows that are related to the current row, while preserving the identity of each individual row:
* **Syntax:** `FUNCTION() OVER (PARTITION BY group_column ORDER BY sort_column)`
* **RANK() vs. DENSE_RANK() vs. ROW_NUMBER():**
  * `ROW_NUMBER()` assigns sequential, unique integers (1, 2, 3, 4) regardless of ties.
  * `RANK()` assigns tied ranks with gaps in sequential numbering (1, 2, 2, 4).
  * `DENSE_RANK()` assigns tied ranks without gaps in sequential numbering (1, 2, 2, 3).
* **Analytical Windows:** Use `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` for rolling averages.

### 3. Aggregate Performance Tuning
* **Filtering before grouping:** Always place simple filters in `WHERE` instead of `HAVING`. `WHERE` filters rows before aggregations are computed, saving memory and CPU cycles.
* **Covering Indexes:** Ensure columns in `GROUP BY` and `WHERE` are indexed together to allow index-only scans, bypassing physical disk reads.

---

## Part 2: 20 Realistic Data Analyst Interview Questions

### Question 1: How do you measure overall support desk SLA compliance?
* **Why the business asks:** Customers expect reliable turnaround times. Measuring overall compliance shows whether we are meeting our contractual obligations.
* **How SQL solves it:** Uses a conditional `CASE` statement inside a `SUM()` function to evaluate resolution times against priority targets (e.g., Urgent <= 180m, High <= 360m) and divides by `COUNT(*)` to get a compliance percentage.
* **Interview Narrative:** 
  > *"I wrote a query that evaluates each ticket's priority against its resolution time to calculate our overall compliance. I found that while low-priority tickets meet SLA targets 91% of the time, our urgent ticket compliance drops to 68%. This suggests that our SLA bottlenecks are concentrated in high-priority queues rather than being a general process issue."*

### Question 2: How would you analyze Month-over-Month ticket volume growth?
* **Why the business asks:** Rapid growth in support volume can lead to longer wait times. We need to measure growth to plan staffing and infrastructure scaling.
* **How SQL solves it:** Employs a Common Table Expression (CTE) to aggregate ticket volume by month, then uses the `LAG()` window function to retrieve the previous month's volume and calculate the percentage change.
* **Interview Narrative:** 
  > *"To measure growth, I used a CTE to aggregate tickets monthly and applied the `LAG` window function to compare sequential months. This allowed me to show leadership that ticket volume grew by 12% in June, which helped justify hiring three additional agents for the upcoming peak season."*

### Question 3: How do you segment customers by ticket volume and satisfaction?
* **Why the business asks:** Not all support requests have the same impact. A high-volume customer with low satisfaction is a high churn risk and requires priority outreach.
* **How SQL solves it:** Groups tickets by customer, calculates frequency and average CSAT, and applies a `CASE` statement to classify customers into segments like "At-Risk Escalator" or "Loyal Customer".
* **Interview Narrative:** 
  > *"I grouped tickets by customer and combined CSAT with submission frequency to build an RFM-like segmentation. This identified a critical segment of 'At-Risk Escalators'—customers who submitted more than 4 tickets but rated their experience below 2.5. We shared this list with our Customer Success team for immediate, proactive outreach."*

### Question 4: How would you perform a Pareto (80/20) analysis on ticket categories?
* **Why the business asks:** Support teams cannot address every issue at once. A Pareto analysis identifies the 20% of ticket categories that drive 80% of total volume, allowing us to focus our efforts where they matter most.
* **How SQL solves it:** Employs window cumulative sums over ticket counts sorted descending, dividing by a cross-joined total to determine the cumulative percentage share.
* **Interview Narrative:** 
  > *"I performed a Pareto analysis using cumulative window sums to identify our primary volume drivers. I found that just two categories—'Billing & Invoicing' and 'Cloud Sync Failures'—account for exactly 81% of our total volume. This allowed us to focus our training and product feedback on these two high-impact areas."*

### Question 5: How do you smooth out daily ticket volume variance to see clear trends?
* **Why the business asks:** Support volume fluctuates naturally by day of the week, which can obscure long-term trends. A rolling average smooths out this noise.
* **How SQL solves it:** Applies an analytical moving average window (`AVG(...) OVER (ORDER BY date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)`) to calculate a rolling 7-day average.
* **Interview Narrative:** 
  > *"To show true demand trends, I calculated a rolling 7-day moving average using a window frame specification. This smoothed out weekend dips and revealed a steady 5% weekly increase in baseline support requests, which helped us adjust our long-term staffing forecasts."*

### Question 6: How do you classify support agents into performance quartiles?
* **Why the business asks:** Standard averages can be skewed by outliers. Quartile segmentation provides a balanced way to identify top performers and those needing coaching.
* **How SQL solves it:** Filters for agents with a minimum ticket volume, calculates their average CSAT, and applies `NTILE(4)` to distribute them into performance quartiles.
* **Interview Narrative:** 
  > *"I used `NTILE(4)` to segment agents into four performance quartiles based on their average CSAT ratings. This allowed us to design targeted mentoring programs, pairing agents in the top quartile with those in the bottom quartile to share best practices."*

### Question 7: How do you identify agents whose CSAT is significantly below their regional average?
* **Why the business asks:** CSAT averages can vary by region due to cultural or linguistic differences. Comparing agents to their regional baseline, rather than a global average, provides a fairer performance metric.
* **How SQL solves it:** Calculates each agent's average CSAT and uses a window partition over the region ID to compare it directly against the regional average, calculating the performance gap.
* **Interview Narrative:** 
  > *"I performed a CSAT gap analysis by comparing agent performance to their regional average using window partitions. This prevented regional differences from skewing the results and allowed us to identify three agents in Europe who were performing significantly below their local baseline, indicating a need for targeted coaching."*

### Question 8: How do you calculate the First-Contact Resolution (FCR) rate by channel?
* **Why the business asks:** Resolving issues on the first contact reduces costs and improves customer satisfaction. FCR helps evaluate which channels are most effective for quick resolutions.
* **How SQL solves it:** Defines FCR as tickets resolved in under 30 minutes, and calculates the percentage of these quick resolutions out of total tickets for each channel.
* **Interview Narrative:** 
  > *"I measured First-Contact Resolution by calculating the percentage of tickets resolved in under 30 minutes. I found that Live Chat achieved an FCR of 74%, while Email sat at just 12%. This data helped us make the business case for migrating transactional queries from Email to Live Chat."*

### Question 9: How do you identify customers with consecutive-day support submissions?
* **Why the business asks:** Consecutive-day ticket submissions often indicate an issue that was closed but not fully resolved, signaling a potential failure in our support quality.
* **How SQL solves it:** Employs `LAG()` to get the previous ticket date for each customer, and filters for records where the date difference is exactly 1 day.
* **Interview Narrative:** 
  > *"I used `LAG` and `DATEDIFF` to identify customers who submitted support requests on consecutive days. This analysis flagged a group of users trapped in 're-opened ticket loops' and allowed our escalation team to step in and resolve their issues permanently."*

### Question 10: How do you identify active tickets at risk of breaching their SLA?
* **Why the business asks:** To prevent SLA breaches, support managers need a real-time risk assessment of the active queue to prioritize routing.
* **How SQL solves it:** Computes the elapsed minutes for open/pending tickets relative to a target date, compares it to the priority SLA limit, and categorizes tickets into risk tiers (e.g. Critical, High, Medium, Low Risk).
* **Interview Narrative:** 
  > *"I created an SLA risk matrix that categorizes open tickets based on the percentage of their SLA window that has already elapsed. This query is designed to power real-time dashboards, allowing managers to route 'High Risk' tickets to available agents before a breach occurs."*

### Question 11: How do you tier products based on volume and customer satisfaction?
* **Why the business asks:** Product teams need to know which products have high support volumes and low satisfaction to prioritize quality improvements and product updates.
* **How SQL solves it:** Computes volume and CSAT for each product, cross-joins with median benchmarks, and tiers products as 'Star', 'Operational Concern', 'Niche Success', or 'Critical Attention'.
* **Interview Narrative:** 
  > *"I built a product tiering matrix by comparing each product's ticket volume and CSAT to our median benchmarks. This flagged our 'Cloud Sync' product as an 'Operational Concern' due to high ticket volumes and below-average CSAT, helping our product team prioritize its stability in the next development cycle."*

### Question 12: How do you evaluate support team speeds against regional baselines?
* **Why the business asks:** Regional operational conditions (such as team size or working hours) affect resolution speeds. Comparing support teams against regional averages helps evaluate their efficiency fairly.
* **How SQL solves it:** Compares team average resolution times against the regional average computed using window functions, highlighting the performance variance.
* **Interview Narrative:** 
  > *"I compared support team resolution speeds to their local regional baselines using window functions. This showed that while our Support Team B in APAC is slower than the global average, they are actually outperforming their regional baseline by 8%, showing the value of using localized benchmarks."*

### Question 13: How do you identify peak support hours for each channel?
* **Why the business asks:** Customer inquiry volumes vary throughout the day. Identifying peak hours helps us schedule staff shifts to match peak demand and reduce wait times.
* **How SQL solves it:** Groups ticket counts by channel and hour of creation, ranking the hours using `ROW_NUMBER()` to identify the top 3 peak hours for each channel.
* **Interview Narrative:** 
  > *"I analyzed peak ticket submission times across our support channels. I found that for Live Chat, peak volume occurs between 11 AM and 1 PM, while Phone support peaks earlier at 9 AM. We used these insights to align our agent shift schedules with these high-volume windows, reducing response times."*

### Question 14: How do you identify the most severe customer service failures in each region?
* **Why the business asks:** To improve support quality, leadership needs to review our worst service failures (very low CSAT combined with very long resolution times) to perform root-cause analysis.
* **How SQL solves it:** Applies `ROW_NUMBER()` partitioned by region, sorted by customer rating ascending and resolution time descending, to isolate the single worst service failure in each region.
* **Interview Narrative:** 
  > *"I wrote a query to isolate the single worst customer experience failure in each region, defined by lowest CSAT and longest resolution time. I compiled these case studies into a report for leadership, revealing that our worst failures were caused by handoff delays between regional teams during shift changes."*

### Question 15: How do you analyze support activity across customer sign-up cohorts?
* **Why the business asks:** Measuring support volume by customer sign-up cohort helps determine whether newer customer cohorts experience more onboarding friction than older, established cohorts.
* **How SQL solves it:** Groups customers into monthly sign-up cohorts, calculates their ticket submission frequency, and ranks regional frequencies within each cohort.
* **Interview Narrative:** 
  > *"I conducted a cohort analysis by grouping customers by their sign-up month and tracking their support ticket frequency. I found that customers who joined in early 2026 had a 30% higher ticket frequency in their first month than historical averages, pointing to a need for improvements in our onboarding documentation."*

### Question 16: How do you find technical bugs or system errors using unstructured ticket descriptions?
* **Why the business asks:** Structured category drop-downs don't always capture the full picture. Searching ticket descriptions for keywords like 'bug' or 'error' helps identify emerging technical issues directly from customer feedback.
* **How SQL solves it:** Uses text pattern matching with `LIKE` for keywords (e.g., `%error%`, `%crash%`) to count matching tickets and calculate their share of total support volume.
* **Interview Narrative:** 
  > *"I scanned unstructured ticket descriptions for keywords like 'error' and 'crash' to identify technical issues. I found that 12% of all support tickets contained these terms, and they were heavily concentrated in our 'Login' category, helping our engineering team prioritize a fix for our authentication server."*

### Question 17: How does support volume compare between weekdays and weekends?
* **Why the business asks:** Staffing a support desk on weekends is expensive. We need to compare weekend and weekday volumes to optimize staffing levels and contain operational costs.
* **How SQL solves it:** Uses `DAYOFWEEK()` to categorize creation timestamps into 'Weekday' or 'Weekend', and aggregates daily average ticket volumes for comparison.
* **Interview Narrative:** 
  > *"I compared weekday and weekend ticket volumes and found that daily average ticket volume drops by 65% on weekends. Based on this data, we were able to safely reduce our weekend staffing levels by half, saving on operational costs without affecting response times."*

### Question 18: How do you evaluate the overall efficiency of our support channels?
* **Why the business asks:** We need to know which support channels offer the best balance of speed and customer satisfaction to guide our channel strategy and resource allocation.
* **How SQL solves it:** Aggregates ticket volume, average resolution time, and average CSAT across support channels, ordering the results by satisfaction.
* **Interview Narrative:** 
  > *"I evaluated our support channels on volume, resolution speed, and satisfaction. This showed that Live Chat was our most efficient channel, with the highest CSAT and fastest resolution times, while Email was our slowest. This data supported our strategy to promote Live Chat as our primary support channel."*

### Question 19: How do you rank agents by efficiency within their support teams?
* **Why the business asks:** To reward top performers and design targeted training, we need to rank agent efficiency within their specific teams rather than across the whole company, as different teams handle issues of varying complexity.
* **How SQL solves it:** Calculates average resolution times per agent and uses `ROW_NUMBER() OVER (PARTITION BY team ORDER BY avg_res_time ASC)` to rank agents within their teams.
* **Interview Narrative:** 
  > *"I ranked agent efficiency within teams using `ROW_NUMBER` over partitioned averages. This allowed us to identify the fastest-resolving agents on each team, helping us document their best practices and share them during team-wide training sessions."*

### Question 20: How do you identify repeat customers and assess retention risks?
* **Why the business asks:** Customers who submit multiple support requests are at a higher risk of churning. We need to identify repeat customers to prioritize their cases and improve retention.
* **How SQL solves it:** Groups tickets by customer, filters for those with a ticket count greater than 1 using `HAVING`, and orders the results to show the most active repeat customers.
* **Interview Narrative:** 
  > *"I used `HAVING` filters to identify repeat customers who submitted more than one ticket. This analysis flagged a group of high-volume users, which we shared with our Customer Success team so they could proactively reach out and ensure these key accounts were fully supported."*
