# SPRINT 8: POWER BI EXECUTIVE DASHBOARD BUILD GUIDE
**Project:** InsightDesk – Customer Support Analytics Platform  
**Author:** Senior Power BI Developer  
**Date:** 2026-07-02  

---

## Page 1: Executive Overview
* **Business Purpose:** High-level executive dashboard designed for leadership to monitor support health, satisfaction (CSAT), and SLA compliance.

### KPIs & Metrics (Card Grid)
* **Total Tickets:** Standard Card showing `[Total Tickets]`.
* **Open Backlog:** Standard Card showing `[Open Tickets]`.
* **SLA Compliance:** Standard Card displaying `[SLA Compliance %]` (Target: >85%).
* **Average CSAT:** Standard Card displaying `[Average Rating (CSAT)]` (Target: >4.0).

### Key Visuals
1. **Support Volume vs. CSAT Trend (Combo Line and Stacked Column Chart):**
   * **X-Axis:** `calendar[Month-Year]`
   * **Column Values:** `[Total Tickets]`
   * **Line Values:** `[Average Rating (CSAT)]` (Plotted on Secondary Y-Axis)
   * **Insight:** Displays support demand surges alongside customer sentiment trends over time.
2. **Tickets by Product (Stacked Bar Chart):**
   * **Y-Axis:** `products[product_name]` (Fiber Internet, Mobile Data, Landline Phone, Cable TV, Satellite TV)
   * **X-Axis:** `[Total Tickets]`
   * **Insight:** Pinpoints which product categories (e.g., Fiber Internet) drive the highest support volume.
3. **SLA Compliance by Region (Clustered Column Chart):**
   * **X-Axis:** `regions[region_name]` (North, West, East, South)
   * **Y-Axis:** `[SLA Compliance %]`
   * **Insight:** Displays localized service bottlenecks, highlighting underperforming areas like the South.

### Interactive Elements
* **Page-Level Slicers:** `regions[region_name]` (Region selector) and `calendar[Quarter]` (Quarter selector).
* **Bookmark Toggle:** Add standard buttons acting as tabs to toggle the trend view between "Trend Chart" and a raw "SLA Data Table".

---

## Page 2: Operations Dashboard
* **Business Purpose:** Direct operational workspace to help support managers monitor active backlog, response speeds, and SLA breaches.

### KPIs & Metrics (Card Grid)
* **Active Queue:** Standard Card showing `[Open Tickets]`.
* **Escalation Rate:** Standard Card showing `[Escalation Rate]`.
* **Average Resolution Speed:** Standard Card displaying `[Average Resolution Time]` in minutes.

### Key Visuals
1. **SLA Breach Risk Matrix (Matrix Visual):**
   * **Rows:** `tickets[priority]` (Urgent, High, Medium, Low)
   * **Columns:** `tickets[status]` (Open, Pending)
   * **Values:** `[Open Tickets]`
   * **Conditional Formatting:** Apply a red-yellow heat gradient where high-priority, unresolved tickets are highlighted as critical risks.
2. **Support Volume Heatmap (Matrix Visual):**
   * **Rows:** `calendar[HourOfDay]`
   * **Columns:** `support_channels[channel_name]` (Live Chat, Email, Phone, Web, Social Media)
   * **Values:** `[Total Tickets]`
   * **Insight:** Displays peak support windows across channels to align staffing schedules (concentrated between 9 AM and 1 PM).
3. **SLA Compliance Gauge (Gauge Visual):**
   * **Value:** `[SLA Compliance %]`
   * **Target:** 0.85
   * **Max Value:** 1.00
   * **Insight:** Real-time progress bar tracking operations against SLA contracts.

### Interactive Elements
* **Visual Filter:** Slicer on `tickets[priority]` to allow rapid triage of Urgent/High tickets.
* **Drill-Through Target:** Configured to receive drill-through from "Executive Overview" to inspect detailed tickets for a specific product or priority tier.

---

## Page 3: Customer Insights
* **Business Purpose:** Deep dive into user demographics, loyalty, and customer experience profiles to identify retention risks.

### KPIs & Metrics (Card Grid)
* **Unique Customers:** Card displaying `[Total Unique Customers]` (Count of distinct customer IDs).
* **Repeat Customers:** Card displaying `[Repeat Customers]`.
* **CSAT Baseline:** Card displaying `[Average Rating (CSAT)]`.

### Key Visuals
1. **Customer Age & Satisfaction (Scatter Plot):**
   * **X-Axis:** `customers[age]`
   * **Y-Axis:** `[Average Rating (CSAT)]`
   * **Legend:** `customers[gender]`
   * **Size:** `[Total Tickets]`
   * **Insight:** Identifies if demographic groups or age ranges experience higher support friction.
2. **Customer Segmentation Ledger (Table Visual):**
   * **Columns:** `customers[customer_name]`, `customers[city]`, `[Total Tickets]`, `[Average Rating (CSAT)]`
   * **Sort Order:** `[Total Tickets]` (Descending)
   * **Insight:** Highlights critical at-risk power users with high ticket volumes and low satisfaction.
3. **CSAT by Support Channel (Clustered Bar Chart):**
   * **Y-Axis:** `support_channels[channel_name]`
   * **X-Axis:** `[Average Rating (CSAT)]`
   * **Insight:** Displays satisfaction ratings across channels, highlighting the efficiency of Live Chat over Email.

### Interactive Elements
* **Demographic Slicers:** Slicer for `customers[gender]` and `customers[age_group]`.
* **Cross-Highlighting:** Clicking on "Live Chat" in the bar chart highlights corresponding customer listings in the Ledger view.

---

## Page 4: Regional Performance
* **Business Purpose:** Geospatial and regional comparative dashboard tracking support metrics by territory and city.

### KPIs & Metrics (Card Grid)
* **Regional Tickets:** Standard Card showing `[Total Tickets]` for the filtered region.
* **Regional SLA %:** Standard Card showing `[SLA Compliance %]` for the filtered region.
* **Regional CSAT:** Standard Card showing `[Average Rating (CSAT)]` for the filtered region.

### Key Visuals
1. **Support Volume Map (Filled Map / Bubble Map):**
   * **Location:** `customers[city]`
   * **Legend:** `regions[region_name]`
   * **Bubble Size:** `[Total Tickets]`
   * **Tooltips:** `[Average Rating (CSAT)]` and `[SLA Compliance %]`
   * **Insight:** Displays geospatial concentration of support issues, highlighting regional hotspots.
2. **City-Level Resolution Speed (Clustered Column Chart):**
   * **X-Axis:** `customers[city]`
   * **Y-Axis:** `[Average Resolution Time]`
   * **Insight:** Compares response speeds across cities to identify localized line issues or capacity constraints.
3. **Regional Operational Matrix (Table Visual):**
   * **Columns:** `regions[region_name]`, `[Total Tickets]`, `[Average Resolution Time]`, `[SLA Compliance %]`, `[Average Rating (CSAT)]`
   * **Insight:** Direct executive scorecard comparing regional performance side-by-side.

### Interactive Elements
* **Geographic Slicer:** Slicer for `regions[region_name]` (North, West, East, South).
* **Drill-Down Capability:** The Map visual allows standard drill-down from Region level to State and City level to inspect local issues.
