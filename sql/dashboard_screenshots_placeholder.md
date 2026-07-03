# SPRINT 8: POWER BI EXECUTIVE DASHBOARD SCREENSHOT PLACEHOLDERS & INTERACTIVE WIREFRAMES
**Project:** InsightDesk – Customer Support Analytics Platform  
**Author:** Senior Power BI Developer  
**Date:** 2026-07-02  

---

This document presents structural, visual ASCII wireframes representing the layout, styling, and design hierarchy implemented within the four Power BI pages.

---

## Page 1: Executive Overview (Aesthetic Slate Theme)

```
========================================================================================================
[ NAVIGATION SIDEBAR ] | INSIGHTDESK EXECUTIVE ANALYTICS                                [ ] Q1 [ ] Q2
-----------------------+--------------------------------------------------------------------------------
[ EXECUTIVE OVERVIEW ] | [Total Tickets]        [Open Backlog]       [SLA Compliance]      [Average CSAT]
[                    ] |     **12,000**             **143**               **81.4%**            **3.82**
[ OPERATIONS DECK    ] | 
[                    ] +--------------------------------------------+-----------------------------------
[ CUSTOMER INSIGHTS  ] | SUPPORT DEMAND & SENTIMENT MONTHLY TRENDS   | TICKETS BY TELECOM PRODUCT
[                    | (Columns: Tickets, Line: CSAT Rating)        | (Fiber Internet leads volume)
[ REGIONAL PERF      ] |                                            |
[                    ] | 1000 +----[Col: Tickets]---- [Line: CSAT]  | Fiber Internet   [==============] 28%
[                    ] |  800 |  █                           *      | Mobile Data      [==========]
[                    ] |  600 |  █   █               *              | Landline Phone   [=======]
[                    ] |  400 |  █   █   █       *                  | Cable TV         [====]
[                    ] |  200 |  █   █   █   █                      | Satellite TV     [==]
[                    ] |    0 +---------------------------          +-----------------------------------
[                    ] |       Jan  Feb  Mar  Apr  May              | SLA COMPLIANCE BY REGION
[                    ] +--------------------------------------------+ North [=================] 88%
[                    ] |                                            | West  [===============] 84%
[                    ] |                                            | East  [=============] 81%
[                    ] |                                            | South [===========] 72%
========================================================================================================
```

---

## Page 2: Operations Dashboard (Queue Triage)

```
========================================================================================================
[ NAVIGATION SIDEBAR ] | OPERATIONS QUEUE HEALTH & SLA COMPLIANCE                       [ Priority Slicer ]
-----------------------+--------------------------------------------------------------------------------
[ EXECUTIVE OVERVIEW ] | [Open Tickets]         [Escalation Rate]     [Average Resolution Speed]
[                    ] |      **143**                **15.2%**                **462 mins**
[ OPERATIONS DECK    ] | 
[                    ] +--------------------------------------------+-----------------------------------
[ CUSTOMER INSIGHTS  ] | SLA BREACH RISK MATRIX                     | SLA COMPLIANCE GAUGE
[                    ] | (Active Open/Pending Tickets)              | 
[ REGIONAL PERF      ] |                                            |       /---------\
[                    ] | Priority  | Open  | Pending | Risk Tier    |      /     |     \     Target: 85%
[                    ] | ----------+-------+---------+------------  |     |      *      |    Current: 81.4%
[                    ] | Urgent    |   12  |    4    | Critical     |      \     |     /
[                    ] | High      |   24  |    8    | High         |       \---------/
[                    ] | Medium    |   56  |   14    | Medium       |       [==== 81.4% ====>]
[                    ] | Low       |   18  |    7    | Low          |
[                    ] +--------------------------------------------+-----------------------------------
[                    ] | CHANNEL UTILIZATION & PEAK SUBMISSION HEATMAP
[                    ] | Hour | Live Chat | Email | Phone | Web  | (Peak hours: 9 AM - 1 PM)
[                    ] | -----+-----------+-------+-------+------+
[                    ] | 09:00|    █ █    |  █ █  |  █ █  |  █   |
[                    ] | 11:00|   █████   |  █ █  |  █ █  |  █   |
========================================================================================================
```

---

## Page 3: Customer Insights (Demographic Triage)

```
========================================================================================================
[ NAVIGATION SIDEBAR ] | CUSTOMER SATISFACTION & EXPERIENCE INSIGHTS                    [ Gender Slicer ]
-----------------------+--------------------------------------------------------------------------------
[ EXECUTIVE OVERVIEW ] | [Total Customers]      [Repeat Customers]     [Average Rating (CSAT)]
[                    ] |     **9,431**              **1,820**                 **3.82 / 5.0**
[ OPERATIONS DECK    ] | 
[                    ] +--------------------------------------------+-----------------------------------
[ CUSTOMER INSIGHTS  ] | AGE VS. RESOLUTION TIME SCATTER PLOT       | CSAT BY SUPPORT CHANNEL
[                    ] | (Bubble size = Ticket volume)              | (Live Chat outperforms Email)
[ REGIONAL PERF      ] |                                            |
[                    ] | CSAT 5 +---[o: 21 yrs]                     | Live Chat      [============] 4.35
[                    ] |      4 |     o                             | Web            [==========] 3.90
[                    ] |      3 |          (o: 45 yrs)              | Phone          [=======] 3.65
[                    ] |      2 |                                   | Email          [=====] 3.20
[                    ] |      1 +-------------------------          +-----------------------------------
[                    ] |        100   300   500   700 mins          | CUSTOMER RISK LEDGER
[                    ] +--------------------------------------------+ Customer    | Vol | CSAT | Risk Tier
[                    ] |                                            | -----------+-----+------+---------
[                    ] |                                            | John Doe    |  6  | 1.2  | Extreme
========================================================================================================
```

---

## Page 4: Regional Performance (Geospatial Insights)

```
========================================================================================================
[ NAVIGATION SIDEBAR ] | REGIONAL OPERATIONAL METRICS & PERFORMANCE                     [ Region Selector ]
-----------------------+--------------------------------------------------------------------------------
[ EXECUTIVE OVERVIEW ] | [Regional Tickets]     [Regional SLA %]       [Regional CSAT Rating]
[                    ] |     **3,450**              **72.0%**                 **3.42 / 5.0**
[ OPERATIONS DECK    ] | 
[                    ] +--------------------------------------------+-----------------------------------
[ CUSTOMER INSIGHTS  ] | TELECOM SUPPORT GEOSPATIAL MAP             | CITY-LEVEL RESOLUTION SPEED
[                    ] | (Southern hotspots concentrated in Texas)   | (Dallas, Houston line bottlenecks)
[ REGIONAL PERF      ] |                                            |
[                    ] |         _  _                               | Dallas  [===================] 840m
[                    ] |       (      )   (North Region)            | Houston [=================] 790m
[                    ] |     (  [o]     )                           | Austin  [============] 610m
[                    ] |      (  [o:Dallas]  [o] )                  | Miami   [==========] 580m
[                    ] |        \_______/ (South Region)            +-----------------------------------
[                    ] +--------------------------------------------+ REGIONAL OPERATIONAL COMPARISON
[                    ] |                                            | Region | Tickets | Res. Time | CSAT
[                    ] |                                            | -------+---------+-----------+-----
[                    ] |                                            | South  |  3,450  |  840m     | 3.42
========================================================================================================
```
