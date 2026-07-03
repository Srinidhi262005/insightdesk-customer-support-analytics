/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface FactSupportTicket {
  ticket_id: string;
  customer_id: string;
  agent_id: string;
  product_id: string;
  sla_tier_id: string;
  created_at: string;
  resolved_at: string | null;
  status: 'Open' | 'Pending' | 'Resolved' | 'Closed';
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  channel: 'Email' | 'Chat' | 'Phone' | 'Web';
  csat_score: number | null; // 1-5 rating
  first_response_time_minutes: number;
  resolution_time_minutes: number | null;
  is_sla_breached: boolean;
  subject: string;
}

export interface DimCustomer {
  customer_id: string;
  customer_name: string;
  email: string;
  company_name: string;
  segment: 'Enterprise' | 'Mid-Market' | 'SMB';
  country: string;
  clv: number; // Customer Lifetime Value in USD
}

export interface DimAgent {
  agent_id: string;
  agent_name: string;
  tier: 'Tier 1' | 'Tier 2' | 'Tier 3';
  department: 'Technical Support' | 'Billing & Accounts' | 'Product Training';
  region: 'North' | 'South' | 'East' | 'West';
  is_active: boolean;
}

export interface DimProduct {
  product_id: string;
  product_name: string;
  category: 'Broadband & Fiber' | 'Mobile Services' | 'Entertainment Services' | 'Enterprise Solutions' | 'Smart Home Solutions';
  sku: string;
  price: number;
}

export interface DimSlaTier {
  sla_tier_id: string;
  sla_name: string;
  target_first_response_hours: number;
  target_resolution_hours: number;
}

export interface QueryResult {
  columns: string[];
  rows: Record<string, any>[];
  executionTimeMs: number;
  explainPlan: string[];
}

export interface ETLStep {
  name: string;
  status: 'pending' | 'running' | 'success' | 'failed';
  message: string;
  rowsProcessed?: number;
}
