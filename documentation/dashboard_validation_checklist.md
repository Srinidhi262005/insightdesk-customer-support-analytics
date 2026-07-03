# SPRINT 8: POWER BI DASHBOARD VALIDATION CHECKLIST
**Project:** InsightDesk – Customer Support Analytics Platform  
**Author:** Senior Power BI Developer  
**Date:** 2026-07-02  

---

This validation checklist outlines the quality assurance procedures to execute during dashboard deployment to verify visual accuracy, relationship integrity, and performance.

---

## 1. Data Model & Relationship Integrity
- [ ] **Star Schema Check:** Confirm all dimensions (`customers`, `agents`, `products`, `ticket_categories`, `support_channels`, `regions`, `calendar`) are correctly related to the central fact table (`tickets`).
- [ ] **Cardinality Verification:**
  - [ ] Customers to Tickets (1 to Many)
  - [ ] Agents to Tickets (1 to Many)
  - [ ] Products to Tickets (1 to Many)
  - [ ] Categories to Tickets (1 to Many)
  - [ ] Channels to Tickets (1 to Many)
  - [ ] Regions to Customers (1 to Many)
  - [ ] Regions to Agents (1 to Many)
  - [ ] Calendar to Tickets (1 to Many)
- [ ] **Filter Direction Check:** Verify that all cross-filter directions are set to **Single** (flowing from Dimension to Fact table). This preserves standard star schema isolation and avoids ambiguous filter paths.
- [ ] **No Active Loops:** Ensure there are no active relationship loops that could trigger ambiguous filter propagation.

---

## 2. DAX Formula & Metric Accuracy
- [ ] **Total Tickets Consistency:** Verify that `[Total Tickets]` matches the overall row count in the raw `tickets` database (12,000 tickets).
- [ ] **Backlog Calculation:** Confirm that `[Open Tickets]` matches SQL results of `status = 'Open'`.
- [ ] **SLA Compliance Validation:**
  - [ ] Verify SLA boundaries are strictly enforced: Urgent (<= 180m), High (<= 360m), Medium (<= 1440m), Low (<= 2880m).
  - [ ] Check that tickets in non-terminal states (Open, Pending) are excluded from the SLA historical compliance calculations.
- [ ] **CSAT Average Safety:** Ensure that `[Average Rating (CSAT)]` excludes null/blank ratings and matches our warehouse SQL baseline.
- [ ] **Resolution Rate Range:** Verify that `[Resolution Rate]` falls within a realistic 0% to 100% boundary.
- [ ] **Division Guarding:** Confirm all division operations utilize the `DIVIDE()` function rather than the forward slash operator (`/`) to prevent Divide-by-Zero (`#DIV/0!`) runtime errors.

---

## 3. Visual & Filter Interactions
- [ ] **Cross-Filtering Check:** Selecting a bar in the "Tickets by Product" chart must correctly cross-filter the "SLA Compliance by Region" visual.
- [ ] **Calendar Slicer Consistency:** Changing the Date Slicer must update all time-sensitive trend lines and cards appropriately.
- [ ] **Visual Tooltips:** Hovering over a regional bubble on the map must display accurate, context-specific tooltips containing regional volume, SLA compliance, and CSAT.
- [ ] **Drill-Through Flow:** Verify that right-clicking a region or product allows users to successfully drill through to "Operations Dashboard", with the regional or product filter prepopulated.
- [ ] **Tab Navigation:** Ensure bookmark-based buttons correctly toggle between "Trend View" and "Data Table View" without resetting page-level slicers.

---

## 4. Performance Tuning & Optimization
- [ ] **Auto Date/Time Disabled:** Turn off the global "Auto Date/Time" setting in Power BI options. Rely exclusively on the custom `calendar` dimension table to reduce the `.pbix` file size and memory footprint.
- [ ] **Performance Analyzer Scan:** Run the built-in *Performance Analyzer* in Power BI Desktop to ensure all visual query execution times remain below **300ms**.
- [ ] **No High-Cardinality Tooltips:** Ensure custom tooltips do not contain high-cardinality values that degrade mouse hover responsiveness.
- [ ] **Measure Nesting:** Ensure lower-level helper measures (e.g., `[Total Tickets]`) are reused inside higher-level measures to promote modularity and cache-efficiency.
