# InsightDesk Customer Support Analytics Platform
## DATABASE ARCHITECTURE & ENGINEERING SPECIFICATION (SPRINT 5)

**Author:** Senior Database Engineer  
**Database System:** MySQL (8.0+)  
**Implementation Stage:** Star Schema Relational Warehouse  

---

## 1. Architectural Model: Kimball Star Schema

The InsightDesk database is designed using the industry-standard **Kimball Dimensional Modeling** methodology. This structure optimizes analytical performance, simplifies downstream business intelligence query formulation (such as Power BI DAX and Python EDA), and scales efficiently for millions of transactions.

### Architectural Layout:
* **Central Fact Table:** `tickets` (containing raw numeric measurements, elapsed duration metrics, qualitative survey scores, and foreign keys).
* **Dimensional Tables:** 
  * `customers` (Subscriber demographics and geography)
  * `agents` (Support workforce characteristics)
  * `regions` (Geographic operations mapping)
  * `products` (Corporate telecom product catalog)
  * `ticket_categories` (Systemic classifications of issues)
  * `support_channels` (Inbound contact methods)

---

## 2. Table Schemas & Relational Diagrams

### Dimensional Entities

#### 1. `regions` (Master Geography)
* **Description:** Represents operational centers of the telecom provider.
* **Schema:**
  * `region_id` (INT, Primary Key, Auto-increment)
  * `region_name` (VARCHAR(50), Unique, Not Null)
  * `cities` (TEXT, Not Null) - Comma-separated list of cities under this region's jurisdiction.

#### 2. `products` (Product Catalog)
* **Description:** Details core services available to subscribers.
* **Schema:**
  * `product_id` (INT, Primary Key, Auto-increment)
  * `product_name` (VARCHAR(100), Unique, Not Null)
  * `category` (VARCHAR(50), Not Null) - High-level categorization (e.g., "Internet Services", "Mobile Services").

#### 3. `ticket_categories` (Issue Categories)
* **Description:** Classifies customer issues.
* **Schema:**
  * `category_id` (INT, Primary Key, Auto-increment)
  * `category_name` (VARCHAR(100), Unique, Not Null)

#### 4. `support_channels` (Inbound Contact Channels)
* **Description:** Ingress paths used by customers to open tickets.
* **Schema:**
  * `channel_id` (INT, Primary Key, Auto-increment)
  * `channel_name` (VARCHAR(50), Unique, Not Null)

#### 5. `agents` (Workforce Master)
* **Description:** Profiles of support staff handling incoming cases.
* **Schema:**
  * `agent_id` (INT, Primary Key, Auto-increment)
  * `name` (VARCHAR(100), Not Null)
  * `experience_level` (VARCHAR(20), Not Null) - Restricted via `CHECK` constraint to `('Junior', 'Mid-Level', 'Senior')`.
  * `team` (VARCHAR(50), Not Null) - Department assignment (e.g., "Technical Support").
  * `region_id` (INT, Foreign Key referencing `regions.region_id`)

#### 6. `customers` (Subscriber Master)
* **Description:** Consolidated subscriber demographics.
* **Schema:**
  * `customer_id` (INT, Primary Key, Auto-increment)
  * `name` (VARCHAR(100), Not Null)
  * `gender` (VARCHAR(20), Nullable)
  * `age` (INT, Nullable)
  * `join_date` (DATE, Not Null)
  * `region_id` (INT, Foreign Key referencing `regions.region_id`)
  * `city` (VARCHAR(100), Not Null)

---

### Central Fact Entity

#### 7. `tickets` (Support Incidents Fact Table)
* **Description:** Core transactional database storing operational metrics and relationship keys.
* **Schema:**
  * `ticket_id` (INT, Primary Key, Auto-increment starting at `100001` for corporate system styling)
  * `customer_id` (INT, Foreign Key referencing `customers.customer_id`)
  * `product_id` (INT, Foreign Key referencing `products.product_id`)
  * `agent_id` (INT, Foreign Key referencing `agents.agent_id`)
  * `category_id` (INT, Foreign Key referencing `ticket_categories.category_id`)
  * `channel_id` (INT, Foreign Key referencing `support_channels.channel_id`)
  * `created_date` (DATETIME, Not Null)
  * `closed_date` (DATETIME, Nullable)
  * `priority` (VARCHAR(15), Not Null, Default 'Medium') - Restricted to `('Low', 'Medium', 'High', 'Urgent')`.
  * `status` (VARCHAR(20), Not Null, Default 'Open') - Restricted to `('Open', 'Pending', 'Resolved', 'Closed')`.
  * `resolution_time_minutes` (INT, Nullable) - Tracked closed durations.
  * `customer_rating` (INT, Nullable) - 1 to 5 CSAT star rating.
  * `complaint_description` (TEXT, Nullable) - Unstructured raw complaint details.

---

## 3. Relationship Design & Referential Integrity

Referential integrity guarantees that transactions are never orphaned, keeping analytical metrics accurate and preventing reporting anomalies:

* **Cascade Rules:** 
  * All foreign keys are configured with `ON DELETE RESTRICT` and `ON UPDATE CASCADE`.
  * `ON DELETE RESTRICT`: Prevents an operator from accidentally deleting a master customer, product, or region if there are associated historical support tickets. This protects historical corporate reports.
  * `ON UPDATE CASCADE`: Ensures that if an internal ID is re-indexed or modified, all corresponding transactional tables are updated instantly.

* **Cardinality Schema:**
  * `regions` (1) ─── < (N) `agents`
  * `regions` (1) ─── < (N) `customers`
  * `customers` (1) ─── < (N) `tickets`
  * `products` (1) ─── < (N) `tickets`
  * `agents` (1) ─── < (N) `tickets`
  * `ticket_categories` (1) ─── < (N) `tickets`
  * `support_channels` (1) ─── < (N) `tickets`

---

## 4. Performance Indexing Strategy

Analytical queries in BI systems typically perform heavy multi-table joins, complex filtering, and large aggregations. Standard primary keys are indexed automatically, but secondary attributes require tailored, high-performance indexes:

| Target Table | Column Name | Index Type | Business & Performance Impact |
| :--- | :--- | :--- | :--- |
| `tickets` | `customer_id` | Single-Column | Speeds up subscriber-level join operations. |
| `tickets` | `product_id` | Single-Column | Accelerates product-level slice/dice analysis. |
| `tickets` | `agent_id` | Single-Column | Speeds up agent performance and operational capacity lookups. |
| `tickets` | `category_id` | Single-Column | Optimizes volume segmentations across support categories. |
| `tickets` | `channel_id` | Single-Column | Accelerates ingress channel distribution queries. |
| `tickets` | `created_date` | Single-Column | Critical for chronological sorting (`ORDER BY`) and time-series range grouping (`GROUP BY YEAR(created_date), MONTH(created_date)`). |
| `tickets` | `status` | Single-Column | Speeds up active backlog queries. |
| `tickets` | `priority` | Single-Column | Accelerates SLA escalation queries. |
| `tickets` | `status`, `priority` | **Composite** | Optimizes dashboard queries matching `WHERE status = 'Open' AND priority = 'Urgent'`. |
| `customers` | `region_id` | Single-Column | Speeds up joins between customer demographics and geography definitions. |
| `agents` | `region_id` | Single-Column | Optimizes regional workforce routing analysis. |
| `customers` | `city` | Single-Column | Speeds up municipal geolocation filters. |
| `agents` | `team` | Single-Column | Accelerates department-level performance aggregations. |

---

## 5. ETL Data Import Workflow

Because raw CSV files generated during Sprint 4 contain deliberate, realistic data quality issues (e.g., negative ages, blank gender fields, trailing spaces in categories), we execute the database implementation in a highly controlled, modular order.

### Ingestion Sequence:
1. **Dimension Configuration Loading:**
   * Load `regions.csv`
   * Load `products.csv`
   * Load `ticket_categories.csv`
   * Load `support_channels.csv`
2. **Master Personnel Loading:**
   * Load `agents.csv`
   * Load `customers.csv`
3. **Transaction Fact Loading:**
   * Load `tickets.csv`

### Empty Strings vs. Database NULLs
Using advanced `SET` commands inside `LOAD DATA INFILE` prevents raw strings or empty fields from being incorrectly cast as zero or blank strings in the database. 

* Example conversion logic inside the loader mapping:
  ```sql
  SET closed_date = NULLIF(TRIM(@v_closed_date), ''),
      resolution_time_minutes = CASE WHEN TRIM(@v_res) = '' THEN NULL ELSE CAST(TRIM(@v_res) AS SIGNED) END
  ```

---

## 6. QA Validation Framework

The platform includes `validation.sql`—a dedicated script featuring defensive diagnostic queries. These queries are executed post-load to generate an initial data-quality report:

1. **Record Count Integrity:** Checks that all tables loaded the correct volume (e.g., 12,000 tickets, 1,522 customer lines).
2. **Profile Duplication Audit:** Scans for identical customer rows (uncovering the 1.5% duplicate threshold).
3. **Null Demographic Diagnostics:** Evaluates the volume of nulls in `age` and `gender` parameters.
4. **Referential Integrity Audit:** Runs an outer join checklist to ensure no single transaction points to a non-existent agent, customer, or product.
5. **Workflow Logic Check:** Verifies that no active (Open/Pending) ticket has completed dates, and all closed tickets have a chronological timeline (`closed_date >= created_date`).
6. **Demographic Outliers:** Uncovers outliers, such as the `-8` or `145` age values, preparing them for the Sprint 6 Python Data Cleaning phase.
