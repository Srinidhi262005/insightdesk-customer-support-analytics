-- ==========================================
-- SPRINT 5: DATABASE CREATION SCRIPT
-- Project: InsightDesk Support Analytics
-- Engineer: Senior Database Engineer
-- ==========================================

-- Create the database if it doesn't exist
CREATE DATABASE IF NOT EXISTS insightdesk_warehouse
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_0900_ai_ci;

USE insightdesk_warehouse;

/*
EXPLANATION OF SETTINGS:

1. DATABASE NAME: insightdesk_warehouse
   - Represents the central relational warehouse that houses support tickets, customer master records, 
     agent characteristics, and support configurations (regions, channels, categories, products).

2. CHARACTER SET: utf8mb4
   - In modern database systems (MySQL 8.0+), utf8mb4 is the recommended default.
   - Unlike the legacy MySQL 'utf8' (which only supports 3-byte characters, limiting it to basic BMP characters),
     'utf8mb4' supports the full 4-byte Unicode character set.
   - This ensures the database can store special characters, multilingual customer names, and emojis without 
     truncation or throwing "Incorrect string value" exceptions. This is critical for unstructured fields like 
     `complaint_description`, which may contain customer emojis, system logs, or special delimiters.

3. COLLATION: utf8mb4_0900_ai_ci
   - 'utf8mb4_0900_ai_ci' is the standard collation for MySQL 8.0+.
   - '0900' refers to the Unicode Collation Algorithm (UCA) version 9.0.0, providing substantial performance 
     and sorting improvements over older versions like 'utf8mb4_unicode_ci' (which is based on UCA 5.2.0).
   - 'ai' stands for Accent Insensitive. Sorting and searching will treat 'e', 'é', and 'ê' identically.
   - 'ci' stands for Case Insensitive. Sorting and comparison will treat 'Smith', 'smith', and 'SMITH' identically.
     This matches standard business requirements where searches and joins should succeed regardless of client-side capitalization variance.
*/
