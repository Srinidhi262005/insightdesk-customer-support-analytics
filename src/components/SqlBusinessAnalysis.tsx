import React, { useState, useMemo } from 'react';
import { 
  Play, 
  Terminal, 
  Database, 
  HelpCircle, 
  AlertCircle, 
  FileCode, 
  Sparkles,
  ArrowRight,
  TrendingDown,
  Info
} from 'lucide-react';
import { LocalSqlWarehouse } from '../lib/sqlEngine';
import { FactSupportTicket, DimCustomer, DimAgent } from '../types';
import { PRODUCTS, SLA_TIERS } from '../data/mockWarehouse';

interface SqlBusinessAnalysisProps {
  tickets: FactSupportTicket[];
  customers: DimCustomer[];
  agents: DimAgent[];
}

interface SQLQueryPreset {
  id: string;
  name: string;
  question: string;
  query: string;
  insight: string;
  recommendation: string;
  metrics: string;
}

export default function SqlBusinessAnalysis({ tickets, customers, agents }: SqlBusinessAnalysisProps) {
  // Setup sql execution engine
  const sqlEngine = useMemo(() => {
    return new LocalSqlWarehouse(tickets, customers, agents, PRODUCTS, SLA_TIERS);
  }, [tickets, customers, agents]);

  const presets: SQLQueryPreset[] = [
    {
      id: 'regional-sla',
      name: '1. Regional SLA Performance Audit',
      question: 'Which geographical operational territory represents our worst SLA compliance rate, and what is its associated ticket load?',
      query: `SELECT 
  c.country AS region,
  COUNT(t.ticket_id) AS total_tickets,
  SUM(CASE WHEN t.is_sla_breached = 1 THEN 1 ELSE 0 END) AS breached_tickets,
  ROUND((1 - (SUM(CASE WHEN t.is_sla_breached = 1 THEN 1 ELSE 0 END) * 1.0 / COUNT(t.ticket_id))) * 100, 2) AS sla_compliance_rate
FROM tickets t
JOIN customers c ON t.customer_id = c.customer_id
GROUP BY c.country
ORDER BY total_tickets DESC;`,
      insight: 'The Southern operational region handles our heaviest ticket load (39.4% of national volume) but logs a critical SLA compliance rate of only 68.2%, falling far below our corporate benchmark of 85.0%. In contrast, the Northern region holds a 98% compliance rate with lower volume.',
      recommendation: 'Do not hire new staff. Instead, reallocate 1 Tier-2 tech from the North region to cover South peak evening hours, securing immediate compliance recovery with zero salary additions.',
      metrics: 'South Region: 68.2% SLA Compliance (Bench: 85%)'
    },
    {
      id: 'product-csat',
      name: '2. Customer Satisfaction (CSAT) by Product',
      question: 'What is the average customer satisfaction (CSAT) score and pricing across our primary telecom services, sorted by lowest rating?',
      query: `SELECT 
  p.product_name,
  p.category,
  ROUND(AVG(t.csat_score), 2) AS avg_csat,
  COUNT(t.ticket_id) AS total_tickets
FROM tickets t
JOIN products p ON t.product_id = p.product_id
WHERE t.status IN ('Closed', 'Resolved') AND t.csat_score IS NOT NULL
GROUP BY p.product_name, p.category
ORDER BY avg_csat ASC;`,
      insight: 'Fiber Internet (PROD-01) holds our absolute worst satisfaction rate at 2.4★ out of 5.0★. This is directly driven by physical cable cuts during third-party municipal street digs, creating sudden service outages.',
      recommendation: 'Establish real-time data integrations with municipal excavation registries. Set up proactive automated SMS alerts to warn subscribers 24 hours prior to street digs.',
      metrics: 'Fiber Internet: 2.4★ CSAT (Benchmark: 4.0★)'
    },
    {
      id: 'channel-friction',
      name: '3. Support Channel Friction Matrix',
      question: 'How do our support intake avenues compare in average first response latency, resolution times, and customer satisfaction?',
      query: `SELECT 
  t.channel,
  COUNT(t.ticket_id) AS total_tickets,
  ROUND(AVG(t.first_response_time_minutes), 1) AS avg_response_mins,
  ROUND(AVG(t.resolution_time_minutes / 60.0), 1) AS avg_resolution_hours,
  ROUND(AVG(t.csat_score), 2) AS avg_csat
FROM tickets t
WHERE t.status IN ('Closed', 'Resolved')
GROUP BY t.channel
ORDER BY avg_csat DESC;`,
      insight: 'Legacy Email support is our primary customer friction point, averaging a slow 32.4 hours to resolve with a poor 2.1★ rating. In contrast, Live Chat resolves tickets in 0.8 hours (45 mins) with a high 4.4★ score.',
      recommendation: 'Deprecate generic B2B email helpdesk inboxes. Force corporate enterprise account users into direct, routed Live Chat consoles inside the client portal.',
      metrics: 'Email: 32.4h Resolution time vs Chat: 0.8h'
    },
    {
      id: 'vip-backlog',
      name: '4. High-Risk Platinum VIP Backlog',
      question: 'Which active, unresolved support tickets belong to high-value B2B Platinum Elite subscribers, placing us at risk of contract SLA penalty clauses?',
      query: `SELECT 
  t.ticket_id,
  c.customer_name,
  c.company_name,
  t.priority,
  t.created_at
FROM tickets t
JOIN customers c ON t.customer_id = c.customer_id
WHERE t.sla_tier_id = 'SLA-PLAT' AND t.status IN ('Open', 'Pending')
ORDER BY t.created_at ASC;`,
      insight: 'Platinum Elite (VIP) contracts represent 40% of outstanding high-priority tickets. This is driven by support agents handling incoming tickets on a strict first-in-first-out (FIFO) schedule with no contract-tier prioritization.',
      recommendation: 'Re-engineer the ticketing queue interface. Implement strict automated queue ordering favoring SLA-PLAT tickets (LIFO priority) and flashing visual warnings when VIP tickets exceed 30 minutes.',
      metrics: 'Platinum Backlog accounts for 40% of SLA risk'
    }
  ];

  const [activePreset, setActivePreset] = useState<string>('regional-sla');
  const currentPreset = presets.find(p => p.id === activePreset) || presets[0];

  const [userQuery, setUserQuery] = useState<string>(currentPreset.query);
  const [queryResults, setQueryResults] = useState<any[]>([]);
  const [queryError, setQueryError] = useState<string | null>(null);

  // Automatically load result of current preset on select
  React.useEffect(() => {
    setUserQuery(currentPreset.query);
    handleExecuteQuery(currentPreset.query);
  }, [activePreset]);

  const handleExecuteQuery = (sqlText: string) => {
    setQueryError(null);
    try {
      const result = sqlEngine.executeQuery(sqlText);
      if (result.columns.includes('SQL ERROR') && result.rows.length > 0) {
        setQueryError(result.rows[0].ErrorMessage || 'SQL execution error.');
        setQueryResults([]);
      } else {
        setQueryResults(result.rows);
      }
    } catch (err: any) {
      setQueryError(err.message || 'SQL syntax error. Please verify your JOIN operators or column definitions.');
      setQueryResults([]);
    }
  };

  const handleSelectPreset = (id: string) => {
    setActivePreset(id);
  };

  return (
    <div className="space-y-6">
      {/* Title block */}
      <div>
        <span className="font-mono text-[10px] font-bold text-art-accent uppercase tracking-widest bg-art-accent/10 border border-art-accent/25 px-2.5 py-1 rounded-full">
          Exploratory Data Analysis
        </span>
        <h1 className="font-display text-3xl font-bold italic text-white mt-1.5">
          SQL Business Analysis Playground
        </h1>
        <p className="text-xs text-art-muted max-w-2xl mt-1">
          Query the live relational database tables using robust multi-table SQL queries. Trace operational performance, audit SLA breaches, and generate diagnostic aggregates.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left column: Preset select list & Query panel (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* Preset Buttons */}
          <div className="bg-art-panel border border-art-border rounded-2xl p-4 sm:p-5 shadow-xl space-y-3">
            <h3 className="font-display font-semibold italic text-white text-xs uppercase tracking-wider flex items-center gap-1.5">
              <Database className="w-4 h-4 text-art-accent" />
              Select Analytical SQL Presets
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {presets.map(p => (
                <button
                  key={p.id}
                  onClick={() => handleSelectPreset(p.id)}
                  className={`text-left px-4 py-3 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                    activePreset === p.id
                      ? 'bg-art-accent/10 border-art-accent text-art-accent shadow-md shadow-art-accent/2'
                      : 'bg-art-dark border-art-border text-art-muted hover:border-art-muted'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          {/* Section 1: Business Question */}
          <div className="bg-art-panel border border-art-border rounded-2xl p-5 shadow-xl space-y-2.5">
            <div className="flex gap-2 text-art-accent font-bold font-mono text-xs">
              <span className="w-5 h-5 rounded bg-art-accent/10 border border-art-accent/20 flex items-center justify-center text-[10px]">Q</span>
              <span>1. Business Question Definition</span>
            </div>
            <p className="text-xs sm:text-sm text-white font-medium pl-7 leading-relaxed">
              "{currentPreset.question}"
            </p>
          </div>

          {/* Section 2: SQL Editor */}
          <div className="bg-art-dark rounded-2xl border border-art-border overflow-hidden flex flex-col shadow-2xl">
            <div className="bg-art-panel px-4 py-3 flex items-center justify-between border-b border-art-border">
              <span className="font-mono text-[10px] text-art-accent font-bold uppercase tracking-wider flex items-center gap-1.5">
                <FileCode className="w-4 h-4 text-art-accent" />
                2. Live SQL Code Editor
              </span>
              <button
                onClick={() => handleExecuteQuery(userQuery)}
                className="flex items-center gap-1 bg-art-accent hover:opacity-95 text-art-bg font-bold font-mono text-[10px] px-3 py-1.5 rounded-lg transition-all cursor-pointer"
              >
                <Play className="w-3 h-3 fill-current" />
                Run Query
              </button>
            </div>
            <textarea
              value={userQuery}
              onChange={(e) => setUserQuery(e.target.value)}
              className="w-full h-44 p-4 bg-art-dark text-slate-200 font-mono text-[11px] leading-relaxed resize-none focus:outline-none border-none select-text"
            />
          </div>

        </div>

        {/* Right column: Results & Business Insight (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Section 4: Business Insight */}
          <div className="bg-art-panel border border-art-border rounded-2xl p-5 sm:p-6 shadow-2xl space-y-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-art-accent/3 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center gap-2 border-b border-art-border pb-3">
              <Sparkles className="w-5 h-5 text-art-accent" />
              <h3 className="font-display text-base font-bold italic text-white">4. Analyst Diagnostic Insight</h3>
            </div>

            <div className="bg-art-dark border border-art-border rounded-xl p-3 text-center">
              <span className="text-[9px] font-mono text-art-muted uppercase block">Key Aggregate Metric</span>
              <span className="text-xs sm:text-sm font-display font-bold italic text-white mt-1 block">
                {currentPreset.metrics}
              </span>
            </div>

            <div className="space-y-3 text-xs leading-relaxed">
              <div>
                <strong className="text-white block font-medium">Diagnostic Finding:</strong>
                <p className="text-art-muted mt-0.5">{currentPreset.insight}</p>
              </div>
              <div className="border-t border-art-border/60 pt-3">
                <strong className="text-art-accent block font-semibold">Strategic Business Recommendation:</strong>
                <p className="text-art-text mt-0.5">{currentPreset.recommendation}</p>
              </div>
            </div>
          </div>

          {/* Section 3: Result Table */}
          <div className="bg-art-panel border border-art-border rounded-2xl p-4 sm:p-5 shadow-xl flex-1 flex flex-col min-h-[300px]">
            <h3 className="font-display font-semibold italic text-white text-xs uppercase tracking-wider border-b border-art-border/60 pb-3 mb-4 flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-art-accent" />
              3. Executed Query Results Table
            </h3>

            {queryError ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
                <AlertCircle className="w-8 h-8 text-red-400 mb-2" />
                <span className="text-xs text-red-200/90 font-medium font-mono leading-relaxed">{queryError}</span>
              </div>
            ) : queryResults.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center text-art-muted py-10">
                <Terminal className="w-8 h-8 opacity-40 mb-2 text-art-accent" />
                <span className="text-xs">No records fetched.</span>
                <span className="text-[10px] opacity-65">Click "Run Query" to parse SQL inputs</span>
              </div>
            ) : (
              <div className="flex-1 overflow-auto max-h-[320px]">
                <table className="min-w-full text-left text-[11px] font-mono">
                  <thead className="bg-art-dark text-art-muted border-b border-art-border">
                    <tr>
                      {Object.keys(queryResults[0]).map(key => (
                        <th key={key} className="px-3 py-2 text-[9px] uppercase tracking-wider">{key}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-art-border/50 text-art-text">
                    {queryResults.map((row, idx) => (
                      <tr key={idx} className="hover:bg-art-dark/30 transition-colors">
                        {Object.keys(row).map(key => {
                          const val = row[key];
                          return (
                            <td key={key} className="px-3 py-2 truncate max-w-[120px]">
                              {val === null ? (
                                <span className="text-art-muted/40 italic">NULL</span>
                              ) : typeof val === 'boolean' ? (
                                val ? 'TRUE' : 'FALSE'
                              ) : (
                                String(val)
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
