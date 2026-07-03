# InsightDesk: Customer Support Analytics Platform

[![GitHub License](https://img.shields.io/github/license/Srinidhi262005/insightdesk-customer-support-analytics?style=for-the-badge&color=emerald)](/LICENSE)
[![SQL Database](https://img.shields.io/badge/Database-Kimball%20Star%20Schema-teal?style=for-the-badge&logo=postgresql)](/sql)
[![Python Pipeline](https://img.shields.io/badge/ETL%20Pipeline-Python%20%26%20Pandas-blue?style=for-the-badge&logo=python)](/clean_data.py)
[![Power BI](https://img.shields.io/badge/Reporting-Power%20BI%20%26%20DAX-yellow?style=for-the-badge&logo=powerbi)](/reports)
[![Full-Stack App](https://img.shields.io/badge/Portfolio%20App-React%20%26%20Express-darkviolet?style=for-the-badge&logo=react)](https://github.com/Srinidhi262005/insightdesk-customer-support-analytics)

Welcome to **InsightDesk**, an end-to-end, enterprise-grade Data Analytics portfolio. This project demonstrates a complete analytical workflow—from raw unstructured data generation and Python ETL pipeline processing, to robust relational Kimball dimensional modeling, advanced SQL business queries, custom Power BI dashboard reporting, and executive strategic deck presentation.

InsightDesk features an **interactive, fully functional portfolio web application** designed specifically for hiring managers and technical recruiters. It provides a guided **5-Minute Portfolio Tour** showcasing all deliverables in real-time, with an in-app interactive SQL terminal to run live queries, a simulated Jupyter ETL execution notebook, an interactive database schema graph, and a presentation slide viewer.

---

## 📖 Table of Contents
- [🎯 Business Problem & Objective](#-business-problem--objective)
- [🧩 Solution Architecture](#-solution-architecture)
- [📂 Repository Structure](#-repository-structure)
- [💾 Database Design & Modeling](#-database-design--modeling)
- [🗄️ SQL Business Analysis](#-sql-business-analysis)
- [🐍 Python ETL & Data Cleaning Pipeline](#-python-etl--data-cleaning-pipeline)
- [📊 Executive Power BI Dashboard](#-executive-power-bi-dashboard)
- [📄 Executive Presentation & Strategic Insights](#-executive-report--strategic-insights)
- [🖥️ Interactive Portfolio Web Application](#%EF%B8%8F-interactive-portfolio-web-application)
- [⚙️ Setup & Installation](#%EF%B8%8F-setup--installation)
- [🧠 Skills Demonstrated](#-skills-demonstrated)
- [🤝 Contact](#-contact)

---

## 🎯 Business Problem & Objective
An international telecommunications firm is experiencing a sudden rise in customer churn, primarily driven by high support ticket response times, recurring product defects, and inconsistent service levels (SLA breaches). To make matters worse, their customer support data is scattered across siloed flat-files, filled with duplicate entries, missing values, and inconsistent time formats.

**The Objective:**
Build a centralized, trusted, and performant modern data warehouse using a **Kimball Star Schema** to provide executive leadership and support managers with:
1. **Operational Metrics:** Real-time visibility into support ticket volumes, SLA compliance, and CSAT scores.
2. **Defect Tracking:** Identification of product-specific or channel-specific issues causing bottlenecks.
3. **Strategic Recommendations:** Strategic, data-driven insights to optimize support agent allocation, improve customer experience, and reduce support overhead.

---

## 🧩 Solution Architecture
InsightDesk models a modern corporate data analytics stack through a multi-stage pipeline:

```
┌─────────────────┐      ┌────────────────┐      ┌────────────────────┐      ┌───────────────────┐
│  Raw Data Gen   │ ───> │  Python ETL    │ ───> │ Kimball Warehouse  │ ───> │ Power BI & DAX    │
│  (Faker Script) │      │  (Data Clean)  │      │ (3NF Star Schema)  │      │ (Interactive)     │
└─────────────────┘      └────────────────┘      └────────────────────┘      └───────────────────┘
                                                                                   │
                                                                                   ▼
┌──────────────────────────────────────────────────────────────────────────────────┴────────────────────────────────┐
│                                       InsightDesk Web Portfolio App & Executive Report                             │
└───────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

1. **Data Generation (`generate_data.py`):** Generates realistic customer, agent, product, and historical ticket data containing intentional real-world data anomalies (missing values, outliers, invalid date formats).
2. **ETL & Data Cleaning (`clean_data.py`):** Uses Python to parse dates, impute outliers, standardize text fields, handle missing records, and export a clean relational dataset.
3. **Dimensional Modeling (`/sql`):** Models a Kimball Star Schema consisting of four Dimension tables and one central Fact table, complete with primary/foreign keys, indexes, and database constraints.
4. **Analytical Querying (`/sql/analysis_queries.sql`):** Executes complex business intelligence queries (e.g., SLA breach analysis, agent performance, regional trends) against the clean database.
5. **Data Visualization (`/reports/InsightDesk.pbix`):** Features an interactive, high-fidelity dashboard built in Power BI with optimized DAX measures and advanced data modeling.
6. **Executive Presentation (`/reports/Executive_Report.pdf`):** A polished executive report highlighting operational findings, root-cause analysis, and strategic recommendations for the Board of Directors.

---

## 📂 Repository Structure
The workspace is organized professionally, dividing the data engineering pipeline from the front-end portfolio application:

```
InsightDesk/
├── assets/                     # Graphic resources and high-fidelity screenshots
│   └── screenshots/            # UI screenshots for README visual presentation
├── data/                       # Portfolio database layers
│   ├── raw/                    # Raw CSV files generated with intentional anomalies
│   └── processed/              # High-quality cleaned CSVs exported after ETL pipeline
├── documentation/              # Data dictionary, DAX measure sheets, build guides, and checklists
├── sql/                        # SQL DDL schemas, constraints, indexes, and business queries
├── notebooks/                  # Step-by-step Jupyter notebooks for EDA and ETL modeling
├── reports/                    # Power BI (.PBIX), executive reports (PDF, DOCX, Markdown)
├── src/                        # Front-end React portfolio UI source code
├── server.ts                   # Backend server for proxy and live app execution
├── clean_data.py               # Master Python cleaning & ETL pipeline script
├── generate_data.py            # Custom Python customer/agent/ticket dataset generator
├── requirements.txt            # Python dependencies (Faker, Pandas, Numpy, Openpyxl)
├── package.json                # React application configuration & dependencies
├── tsconfig.json               # TypeScript compiler configuration
└── LICENSE                     # MIT Open Source License
```

---

## 💾 Database Design & Modeling
The database uses a classic **Kimball Star Schema** optimized for analytical read-performance. The model isolates descriptive attributes into highly descriptive dimension tables, joining them to a quantitative, numeric fact table via foreign key constraints.

<p align="center">
  <img src="assets/screenshots/database_schema.jpg" alt="Kimball Star Schema" width="85%" referrerPolicy="no-referrer" />
</p>

### Table Schema Definitions:
* **`fact_support_tickets`** (Central Fact Table): Contains transactional metrics such as `resolution_time_minutes`, `response_time_minutes`, `csat_score`, and foreign keys.
* **`dim_customers`** (Dimension): Captures customer-specific metadata like `account_tier` (Basic, Premium, Enterprise), sign-up date, and geography.
* **`dim_agents`** (Dimension): Tracks agent profiles, including assigned `support_tier`, `hire_date`, and name.
* **`dim_products`** (Dimension): Catalog of corporate products supporting the tickets (`product_line`, `version`).
* **`dim_sla_tiers`** (Dimension): Defines SLA terms, including `target_response_time` and `target_resolution_time` thresholds.

Detailed configurations, primary key mappings, and optimized indexes can be found in the [SQL Directory](/sql).

---

## 🗄️ SQL Business Analysis
To answer critical operational questions from stakeholders, advanced SQL queries have been developed using window functions, common table expressions (CTEs), and aggregation groupings. 

You can review all analyses in [sql/analysis_queries.sql](/sql/analysis_queries.sql). Below is an example of an executive query calculating **SLA Compliance and Average CSAT by Product Line**:

```sql
-- SLA Compliance & CSAT Score Breakdown by Product Line
WITH ProductPerformance AS (
  SELECT 
    p.product_line,
    p.product_name,
    COUNT(t.ticket_id) AS total_tickets,
    SUM(CASE WHEN t.is_sla_breached = 1 THEN 1 ELSE 0 END) AS breached_tickets,
    AVG(t.csat_score) AS avg_csat
  FROM fact_support_tickets t
  JOIN dim_products p ON t.product_id = p.product_id
  GROUP BY p.product_line, p.product_name
)
SELECT 
  product_line,
  product_name,
  total_tickets,
  ROUND(((1.0 - (breached_tickets::NUMERIC / total_tickets)) * 100.0), 2) AS sla_compliance_pct,
  ROUND(avg_csat, 2) AS average_csat_score
FROM ProductPerformance
ORDER BY sla_compliance_pct ASC;
```

---

## 🐍 Python ETL & Data Cleaning Pipeline
The ETL pipeline resolves real-world data issues before uploading records to the warehouse. The master python pipeline `clean_data.py` and step-by-step Jupyter notebooks located in `/notebooks` execute:

1. **Date Parsing & Standardization:** Standardizes 12+ raw, inconsistent datetime string representations into standard ISO dates.
2. **Outlier Imputation:** Imputes extreme, impossible `resolution_time_minutes` outliers (e.g., negative values or duration exceeding 6 months) using localized median values.
3. **Missing Value Treatment:** Imputes missing customer sign-up dates using historical cohort medians, and fills missing CSAT values with a default `NULL` placeholder to preserve rating statistics.
4. **Foreign Key Verification:** Runs relational checks to ensure every customer, agent, and product referenced in raw transaction files exists in respective dimension tables.

<p align="center">
  <img src="assets/screenshots/python_data_cleaning.jpg" alt="Python ETL Pipeline" width="85%" referrerPolicy="no-referrer" />
</p>

You can execute the ETL pipeline locally:
```bash
python clean_data.py
```
This processes files from `data/raw/` and exports fully structured, clean CSV tables to `data/processed/`.

---

## 📊 Executive Power BI Dashboard
The Power BI template (`reports/InsightDesk.pbix`) is a production-quality, multi-view report styled in an elegant corporate dark canvas. It presents visual insights directly mapping back to our data warehouse.

<p align="center">
  <img src="assets/screenshots/executive_dashboard.jpg" alt="Executive Power BI Dashboard" width="85%" referrerPolicy="no-referrer" />
</p>

### Key Analytical Views:
* **Executive Summary:** Overview of critical metrics including total tickets, SLA compliance rate, average customer satisfaction (CSAT), and support-to-sales ratios.
* **Operational Drill-Down:** Deep-dive into ticket category volume (billing, technical, account), regional ticket trends, and agent load distributions.
* **SLA & Bottleneck Analysis:** Pinpoints exactly where breaches occur—whether localized to a specific product line, channel (e.g., Email vs. Chat), or agent team.

All custom formulas are defined using highly performant, clean DAX code. You can view the list of measures in the [DAX Sheet](/documentation/dax_measures.md).

---

## 📄 Executive Report & Strategic Insights
Beyond technical implementation, this project delivers strategic business consulting. In [reports/Executive_Report.pdf](/reports/Executive_Report.pdf) (and the matching slide deck), we translate data metrics into three high-impact strategic recommendations for executive leadership:

1. **Agent Redistribution:** High volumes of technical billing tickets on Mondays trigger frequent SLA breaches. Recommending a 25% agent shift-forward schedule on Monday mornings to flatten the load curve.
2. **SLA Tier Tiering:** Premium and Enterprise account-tier tickets exhibit longer average response times during holidays. Proposing a dedicated SLA routing queue for Tier 1 Enterprise customer accounts.
3. **Product Hot-Fixes:** Product Line 'B' accounts for 42% of all hardware failure tickets, triggering low CSAT scores. Recommending immediate coordination with product-development teams to address hardware durability.

---

## 🖥️ Interactive Portfolio Web Application
InsightDesk comes packaged with a React, TypeScript, and Tailwind portfolio application so recruiters can review this project interactively.

<p align="center">
  <img src="assets/screenshots/home_page.jpg" alt="InsightDesk Portfolio App Home" width="85%" referrerPolicy="no-referrer" />
</p>

### Interactive Features:
* **5-Minute Recruiter Tour:** A step-by-step guided journey through each deliverable, explaining the technical and business choices made in each view.
* **SQL Analysis Console:** An interactive, simulated SQL terminal allowing you to write, edit, and run real SQL statements against our support database in real-time. Try running:
  ```sql
  SELECT account_tier, COUNT(*) AS count, AVG(csat_score) AS avg_csat FROM dim_customers JOIN fact_support_tickets ON dim_customers.customer_id = fact_support_tickets.customer_id GROUP BY account_tier;
  ```
  <p align="center">
    <img src="assets/screenshots/sql_analysis.jpg" alt="SQL terminal" width="85%" referrerPolicy="no-referrer" />
  </p>
* **Simulated ETL Jupyter Notebook:** Visualizes the Python cleaning steps, showing outputs, histograms, and data status cards before and after cleansing.
* **Dynamic Dataset Generator:** Lets you re-generate the mock data, adjusting raw volume (e.g., generating 10,000+ rows) and modifying anomaly levels to test the ETL script's robustness.

---

## ⚙️ Setup & Installation

### 💻 Local Frontend App & Dev Server
To run the interactive dashboard application locally on your system:

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/Srinidhi262005/insightdesk-customer-support-analytics.git
   cd insightdesk-customer-support-analytics
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:3000`.

---

### 🐍 Running the Python Data Pipeline
To set up Python and execute the data pipeline or notebooks locally:

1. **Create and Activate a Virtual Environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. **Install Python Packages:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Generate a Custom Dataset:**
   ```bash
   python generate_data.py
   ```

4. **Execute the ETL Pipeline:**
   ```bash
   python clean_data.py
   ```

---

## 🧠 Skills Demonstrated
* **Data Engineering & ETL:** Outlier imputation, standardizing timestamps, cohort imputation, and schema loading using Python and Jupyter.
* **Relational Database Design:** Normalization (3NF), Kimball dimensional modeling, primary/foreign key constraint configurations, and performance indexing.
* **Advanced SQL:** Window functions (PARTITION BY), aggregations, multi-table JOINs, common table expressions (CTEs), and query planning.
* **BI & Data Visualization:** High-fidelity dashboard design in Power BI, data modeling, visual layouts, and advanced DAX measures.
* **Strategic Consulting:** Root-cause analysis, executive storytelling, business translation of technical metrics, and boardroom slide presentation design.

---

## 🤝 Contact
Built by **Srinidhi Reddy Kaiytha**  
📧 **Email:** [srinidhireddykaiytha@gmail.com](mailto:srinidhireddykaiytha@gmail.com)  
🖥️ **Portfolio Repository:** [insightdesk-customer-support-analytics](https://github.com/Srinidhi262005/insightdesk-customer-support-analytics)  

Feel free to reach out for data analyst, data engineer, or business intelligence roles!
