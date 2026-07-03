# SPRINT 8: POWER BI DAX MEASURES SPECIFICATION
**Project:** InsightDesk – Customer Support Analytics Platform  
**Author:** Senior Power BI Developer  
**Date:** 2026-07-02  

---

## DAX Measures Dictionary

This document details the precise, production-ready DAX expressions to implement inside the **InsightDesk** Power BI data model. All measures are optimized for performance, utilize defensive division logic to avoid divide-by-zero errors, and leverage proper filter context propagation.

---

### 1. Total Tickets
* **Description:** Counts the overall volume of support tickets registered in the system.
* **DAX Expression:**
  ```dax
  Total Tickets = COUNTROWS('tickets')
  ```
* **Business Purpose:** Establishes the primary baseline volume for operational capacity tracking.

### 2. Open Tickets
* **Description:** Filters the tickets table for active, unresolved requests currently in progress.
* **DAX Expression:**
  ```dax
  Open Tickets = CALCULATE([Total Tickets], 'tickets'[status] = "Open")
  ```
* **Business Purpose:** Represents the active workload backlog requiring immediate dispatcher or agent attention.

### 3. Closed Tickets
* **Description:** Counts tickets that have successfully reached a terminal status (Closed or Resolved).
* **DAX Expression:**
  ```dax
  Closed Tickets = CALCULATE([Total Tickets], 'tickets'[status] IN {"Closed", "Resolved"})
  ```
* **Business Purpose:** Measures historical completion volume and resolution throughput.

### 4. Resolution Rate
* **Description:** The proportion of total tickets that have been successfully resolved or closed.
* **DAX Expression:**
  ```dax
  Resolution Rate = DIVIDE([Closed Tickets], [Total Tickets], 0)
  ```
* **Business Purpose:** Direct indicator of support desk capacity and queue clearing efficiency.

### 5. Average Resolution Time (Minutes)
* **Description:** Calculates the average time elapsed from ticket creation to resolution.
* **DAX Expression:**
  ```dax
  Average Resolution Time = 
  AVERAGE('tickets'[resolution_time_minutes])
  ```
* **Business Purpose:** Primary speed efficiency metric. Placed in gauge visuals against SLA targets.

### 6. Average Rating (CSAT)
* **Description:** Computes the average Customer Satisfaction score on a 1-5 scale for resolved tickets with ratings.
* **DAX Expression:**
  ```dax
  Average Rating (CSAT) = 
  CALCULATE(
      AVERAGE('tickets'[customer_rating]),
      'tickets'[status] IN {"Closed", "Resolved"},
      NOT(ISBLANK('tickets'[customer_rating]))
  )
  ```
* **Business Purpose:** Ultimate customer experience quality indicator, used for performance evaluation.

### 7. SLA Compliance %
* **Description:** Computes the percentage of resolved tickets that met corporate SLA deadlines based on their priority tiers:
  * **Urgent:** <= 3 Hours (180 minutes)
  * **High:** <= 6 Hours (360 minutes)
  * **Medium:** <= 24 Hours (1440 minutes)
  * **Low:** <= 48 Hours (2880 minutes)
* **DAX Expression:**
  ```dax
  SLA Compliance % = 
  VAR CompliantTickets = 
      CALCULATE(
          [Total Tickets],
          (
              ('tickets'[priority] = "Urgent" && 'tickets'[resolution_time_minutes] <= 180) ||
              ('tickets'[priority] = "High" && 'tickets'[resolution_time_minutes] <= 360) ||
              ('tickets'[priority] = "Medium" && 'tickets'[resolution_time_minutes] <= 1440) ||
              ('tickets'[priority] = "Low" && 'tickets'[resolution_time_minutes] <= 2880)
          ),
          'tickets'[status] IN {"Closed", "Resolved"}
      )
  VAR TotalClosedWithTime = 
      CALCULATE(
          [Total Tickets],
          'tickets'[status] IN {"Closed", "Resolved"},
          NOT(ISBLANK('tickets'[resolution_time_minutes]))
      )
  RETURN
      DIVIDE(CompliantTickets, TotalClosedWithTime, 0)
  ```
* **Business Purpose:** Critical operational KPI to measure SLA performance and contract compliance.

### 8. Escalation Rate
* **Description:** Measures the percentage of tickets categorized as high severity (High or Urgent).
* **DAX Expression:**
  ```dax
  Escalation Rate = 
  DIVIDE(
      CALCULATE([Total Tickets], 'tickets'[priority] IN {"High", "Urgent"}),
      [Total Tickets],
      0
  )
  ```
* **Business Purpose:** Monitors queue complexity; high escalation rates suggest critical network outrages or systemic failures.

### 9. Repeat Customers
* **Description:** Counts the number of unique customers who have submitted more than one support ticket.
* **DAX Expression:**
  ```dax
  Repeat Customers = 
  COUNTROWS(
      FILTER(
          VALUES('tickets'[customer_id]),
          CALCULATE(COUNTROWS('tickets')) > 1
      )
  )
  ```
* **Business Purpose:** Pinpoints retention risks; repeat complaints indicate unresolved primary issues or chronic network failures.

### 10. Monthly Ticket Growth
* **Description:** Compares current month ticket volume with the previous month to calculate percentage growth.
* **DAX Expression:**
  ```dax
  Monthly Ticket Growth = 
  VAR CurrentMonthVolume = [Total Tickets]
  VAR PreviousMonthVolume = 
      CALCULATE(
          [Total Tickets],
          DATEADD('calendar'[Date], -1, MONTH)
      )
  RETURN
      DIVIDE(CurrentMonthVolume - PreviousMonthVolume, PreviousMonthVolume, 0)
  ```
* **Business Purpose:** Monitors volume growth over time to guide capacity planning and staffing.

### 11. Average Resolution by Product
* **Description:** Computes the average resolution time for the selected product while ignoring external filters on other columns of the product table.
* **DAX Expression:**
  ```dax
  Average Resolution by Product = 
  CALCULATE(
      [Average Resolution Time],
      ALLEXCEPT('products', 'products'[product_name])
  )
  ```
* **Business Purpose:** Establishes product-level baselines to compare against general performance averages.

### 12. Average Resolution by Region
* **Description:** Computes the average resolution time for the selected region while ignoring other regional table filters.
* **DAX Expression:**
  ```dax
  Average Resolution by Region = 
  CALCULATE(
      [Average Resolution Time],
      ALLEXCEPT('regions', 'regions'[region_name])
  )
  ```
* **Business Purpose:** Provides a localized regional baseline to evaluate team performance and support scheduling.
