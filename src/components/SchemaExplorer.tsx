import React, { useState } from 'react';
import { Database, Table, Key, FileCode, Eye, Info, Link2 } from 'lucide-react';

interface ColumnMeta {
  name: string;
  type: string;
  constraint: string;
  description: string;
}

export default function SchemaExplorer() {
  const [selectedTable, setSelectedTable] = useState<string>('tickets');
  const [viewMode, setViewMode] = useState<'dictionary' | 'sample'>('dictionary');

  const tablesMeta: Record<string, { name: string; description: string; columns: ColumnMeta[]; sampleRows: any[] }> = {
    tickets: {
      name: 'tickets',
      description: 'Central transaction ticket table. Logs individual subscriber technical support, billing inquiries, and channel metrics.',
      columns: [
        { name: 'ticket_id', type: 'INT', constraint: 'PRIMARY KEY AUTO_INCREMENT', description: 'Unique identification key for each incoming support ticket.' },
        { name: 'customer_id', type: 'VARCHAR(15)', constraint: 'FOREIGN KEY -> customers.customer_id', description: 'Links the transaction ticket to the lodging subscriber.' },
        { name: 'product_id', type: 'VARCHAR(15)', constraint: 'FOREIGN KEY -> products.product_id', description: 'Links to the specific telecom service or plan causing friction.' },
        { name: 'agent_id', type: 'VARCHAR(15)', constraint: 'FOREIGN KEY -> agents.agent_id', description: 'Identifies the customer service agent assigned to resolve the ticket.' },
        { name: 'sla_tier_id', type: 'VARCHAR(15)', constraint: 'FOREIGN KEY -> sla_tiers.sla_tier_id', description: 'Determines response and resolution hour targets.' },
        { name: 'created_at', type: 'DATETIME', constraint: 'NOT NULL', description: 'Exact timestamp when the ticket was logged in UTC.' },
        { name: 'resolved_at', type: 'DATETIME', constraint: 'NULLABLE', description: 'Timestamp when service state transitioned to Resolved. Null for active backlog.' },
        { name: 'status', type: 'VARCHAR(15)', constraint: 'NOT NULL', description: 'Workflow state: Open, Pending, Resolved, Closed.' },
        { name: 'priority', type: 'VARCHAR(10)', constraint: 'NOT NULL', description: 'Urgency classification: Low, Medium, High, Urgent.' },
        { name: 'channel', type: 'VARCHAR(15)', constraint: 'NOT NULL', description: 'Intake avenue used: Email, Chat, Phone, Web.' },
        { name: 'csat_score', type: 'INT', constraint: 'NULLABLE (1-5)', description: 'Customer satisfaction survey score filled post-closure. NULL for open/unrated tickets.' },
        { name: 'first_response_time_minutes', type: 'INT', constraint: 'NOT NULL', description: 'Minutes elapsed between creation and first technician reply.' },
        { name: 'resolution_time_minutes', type: 'INT', constraint: 'NULLABLE', description: 'Calculated minutes elapsed to final resolution. NULL if active.' },
        { name: 'is_sla_breached', type: 'BOOLEAN', constraint: 'NOT NULL', description: 'Boolean flag indicating response or resolution target violations.' },
        { name: 'subject', type: 'TEXT', constraint: 'NOT NULL', description: 'Customer-submitted literal complaint subject.' }
      ],
      sampleRows: [
        { ticket_id: 'TKT-1001', customer_id: 'CUST-001', product_id: 'PROD-01', agent_id: 'AGNT-02', sla_tier_id: 'SLA-PLAT', created_at: '2026-06-30 08:14:00', resolved_at: '2026-06-30 11:24:00', status: 'Closed', priority: 'High', channel: 'Chat', csat_score: 5, first_response_time_minutes: 15, resolution_time_minutes: 190, is_sla_breached: false, subject: 'Fiber connection drops intermittently during high-heat afternoon peaks.' },
        { ticket_id: 'TKT-1002', customer_id: 'CUST-002', product_id: 'PROD-02', agent_id: 'AGNT-05', sla_tier_id: 'SLA-STD', created_at: '2026-07-01 14:32:00', resolved_at: null, status: 'Open', priority: 'Medium', channel: 'Phone', csat_score: null, first_response_time_minutes: 110, resolution_time_minutes: null, is_sla_breached: false, subject: 'Billing error: charged $85 instead of the $55 promo price.' }
      ]
    },
    customers: {
      name: 'customers',
      description: 'Subscriber master table. Holds static demographic files, segment metadata, and lifetime contract value.',
      columns: [
        { name: 'customer_id', type: 'VARCHAR(15)', constraint: 'PRIMARY KEY', description: 'Unique identification code for each telecom subscriber.' },
        { name: 'customer_name', type: 'VARCHAR(100)', constraint: 'NOT NULL', description: 'Subscriber legal full name.' },
        { name: 'email', type: 'VARCHAR(100)', constraint: 'NOT NULL', description: 'Contact email address.' },
        { name: 'company_name', type: 'VARCHAR(100)', constraint: 'NOT NULL', description: 'Employer or corporate subsidiary name for B2B accounts.' },
        { name: 'segment', type: 'VARCHAR(20)', constraint: 'NOT NULL', description: 'Account tier: Enterprise, Mid-Market, SMB.' },
        { name: 'country', type: 'VARCHAR(30)', constraint: 'NOT NULL', description: 'Geographical region grouping: North, South, East, West.' },
        { name: 'clv', type: 'INT', constraint: 'NULLABLE', description: 'Customer Lifetime Value (USD).' }
      ],
      sampleRows: [
        { customer_id: 'CUST-001', customer_name: 'Robert Smith', email: 'robert.smith@acmetel.com', company_name: 'Acme Telecom Client', segment: 'Enterprise', country: 'North', clv: 45000 },
        { customer_id: 'CUST-002', customer_name: 'Jennifer Williams', email: 'jennifer.williams@globex.io', company_name: 'Globex Telecom Client', segment: 'Enterprise', country: 'South', clv: 38000 }
      ]
    },
    agents: {
      name: 'agents',
      description: 'Personnel table tracking helpdesk staff, technician levels, department ownership, and assigned regions.',
      columns: [
        { name: 'agent_id', type: 'VARCHAR(15)', constraint: 'PRIMARY KEY', description: 'Unique identification code for each technician.' },
        { name: 'agent_name', type: 'VARCHAR(100)', constraint: 'NOT NULL', description: 'Full legal name.' },
        { name: 'tier', type: 'VARCHAR(10)', constraint: 'NOT NULL', description: 'Support expertise level: Tier 1, Tier 2, Tier 3.' },
        { name: 'department', type: 'VARCHAR(50)', constraint: 'NOT NULL', description: 'Department assignment: Technical Support, Billing & Accounts, Product Training.' },
        { name: 'region', type: 'VARCHAR(30)', constraint: 'NOT NULL', description: 'Geographical area assigned: North, South, East, West.' },
        { name: 'is_active', type: 'BOOLEAN', constraint: 'NOT NULL', description: 'Boolean status indicating active service desk shift.' }
      ],
      sampleRows: [
        { agent_id: 'AGNT-01', agent_name: 'Sarah Jenkins', tier: 'Tier 3', department: 'Technical Support', region: 'North', is_active: true },
        { agent_id: 'AGNT-02', agent_name: 'Marcus Chen', tier: 'Tier 2', department: 'Technical Support', region: 'South', is_active: true }
      ]
    },
    products: {
      name: 'products',
      description: 'Service catalog lookup table containing retail subscriptions, corporate network packages, and pricing tiers.',
      columns: [
        { name: 'product_id', type: 'VARCHAR(15)', constraint: 'PRIMARY KEY', description: 'Unique product catalog identifier.' },
        { name: 'product_name', type: 'VARCHAR(100)', constraint: 'NOT NULL', description: 'Public marketing name for the service.' },
        { name: 'category', type: 'VARCHAR(50)', constraint: 'NOT NULL', description: 'Product category grouping (e.g. Broadband & Fiber, Mobile Services).' },
        { name: 'sku', type: 'VARCHAR(25)', constraint: 'UNIQUE NOT NULL', description: 'Stock Keeping Unit identifier.' },
        { name: 'price', type: 'INT', constraint: 'NOT NULL', description: 'Monthly subscription price in USD.' }
      ],
      sampleRows: [
        { product_id: 'PROD-01', product_name: 'Fiber Internet 1Gbps', category: 'Broadband & Fiber', sku: 'SKU-TEL-FIBER', price: 90 },
        { product_id: 'PROD-02', product_name: 'DSL High-Speed Broadband', category: 'Broadband & Fiber', sku: 'SKU-TEL-DSL', price: 55 }
      ]
    }
  };

  const currentTable = tablesMeta[selectedTable] || tablesMeta['tickets'];

  return (
    <div className="space-y-6">
      {/* Overview */}
      <div>
        <span className="font-mono text-[10px] font-bold text-art-accent uppercase tracking-widest bg-art-accent/10 border border-art-accent/25 px-2.5 py-1 rounded-full">
          Relational Database Structure
        </span>
        <h1 className="font-display text-3xl font-bold italic text-white mt-1.5">
          Database Schema Explorer
        </h1>
        <p className="text-xs text-art-muted max-w-2xl mt-1">
          Explore the normalized 3NF relational database structure designed in MySQL to prevent structural anomalies and secure referential integrity.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Visual ERD Map (4 cols) */}
        <div className="lg:col-span-4 bg-art-panel border border-art-border rounded-2xl p-5 flex flex-col justify-between shadow-2xl">
          <div>
            <h3 className="font-display font-semibold text-white italic text-base flex items-center gap-2 mb-1">
              <Database className="w-4 h-4 text-art-accent" />
              Relational Schema Map
            </h3>
            <p className="text-art-muted text-xs">
              Click on any table node to explore its keys, datatypes, constraints, and mock record dictionaries.
            </p>
          </div>

          {/* Table Relations */}
          <div className="relative min-h-[280px] my-4 flex items-center justify-center">
            
            {/* Central Table: tickets */}
            <button
              onClick={() => setSelectedTable('tickets')}
              className={`absolute z-10 w-44 p-3.5 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                selectedTable === 'tickets'
                  ? 'bg-art-accent border-art-accent text-art-bg shadow-lg scale-105 font-bold'
                  : 'bg-art-dark border-art-border hover:border-art-muted text-slate-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`font-mono text-[7px] font-bold ${selectedTable === 'tickets' ? 'text-art-bg/80' : 'text-art-accent'}`}>CENTRAL FACT</span>
                <div className={`w-1.5 h-1.5 rounded-full ${selectedTable === 'tickets' ? 'bg-art-bg' : 'bg-art-accent'} animate-pulse`} />
              </div>
              <h4 className="font-display italic font-bold text-xs mt-1 truncate">tickets</h4>
              <div className={`text-[8px] mt-1.5 flex justify-between ${selectedTable === 'tickets' ? 'text-art-bg/75' : 'text-art-muted'}`}>
                <span>Total records:</span>
                <span className={`font-mono font-bold ${selectedTable === 'tickets' ? 'text-art-bg' : 'text-white'}`}>~12,380</span>
              </div>
            </button>

            {/* Radiant Tables */}
            {/* customers */}
            <button
              onClick={() => setSelectedTable('customers')}
              className={`absolute top-0 left-2 w-28 p-2 rounded-lg border text-left transition-all duration-300 cursor-pointer ${
                selectedTable === 'customers'
                  ? 'bg-art-accent/10 border-art-accent text-art-accent scale-105'
                  : 'bg-art-dark border-art-border text-art-muted'
              }`}
            >
              <div className="flex items-center gap-1">
                <Key className="w-2 h-2 text-art-accent shrink-0" />
                <span className="font-mono text-[7px] font-bold">SUBSCRIBER</span>
              </div>
              <h5 className="font-display italic font-semibold text-[10px] mt-0.5 truncate">customers</h5>
            </button>

            {/* agents */}
            <button
              onClick={() => setSelectedTable('agents')}
              className={`absolute top-0 right-2 w-28 p-2 rounded-lg border text-left transition-all duration-300 cursor-pointer ${
                selectedTable === 'agents'
                  ? 'bg-art-accent/10 border-art-accent text-art-accent scale-105'
                  : 'bg-art-dark border-art-border text-art-muted'
              }`}
            >
              <div className="flex items-center gap-1">
                <Key className="w-2 h-2 text-art-accent shrink-0" />
                <span className="font-mono text-[7px] font-bold">STAFF</span>
              </div>
              <h5 className="font-display italic font-semibold text-[10px] mt-0.5 truncate">agents</h5>
            </button>

            {/* products */}
            <button
              onClick={() => setSelectedTable('products')}
              className={`absolute bottom-2 w-28 p-2 rounded-lg border text-left transition-all duration-300 cursor-pointer ${
                selectedTable === 'products'
                  ? 'bg-art-accent/10 border-art-accent text-art-accent scale-105'
                  : 'bg-art-dark border-art-border text-art-muted'
              }`}
            >
              <div className="flex items-center gap-1">
                <Key className="w-2 h-2 text-art-accent shrink-0" />
                <span className="font-mono text-[7px] font-bold">CATALOG</span>
              </div>
              <h5 className="font-display italic font-semibold text-[10px] mt-0.5 truncate">products</h5>
            </button>
            
            {/* Dotted orbits */}
            <div className="absolute inset-4 border border-dashed border-art-border/80 pointer-events-none rounded-full" />
          </div>

          <div className="bg-art-dark border border-art-border rounded-xl p-3.5 flex gap-2.5 items-start">
            <Info className="w-4 h-4 text-art-accent shrink-0 mt-0.5" />
            <p className="text-[11px] text-art-muted leading-relaxed">
              <strong className="text-white">Relational Integrity:</strong> Moving away from redundant sheets prevents data anomalies. Foreign keys maintain absolute row-referential compliance.
            </p>
          </div>
        </div>

        {/* Dictionary / sample row detail (8 cols) */}
        <div className="lg:col-span-8 bg-art-panel border border-art-border rounded-2xl p-5 sm:p-6 shadow-2xl flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-art-border pb-4 mb-5">
              <div>
                <div className="flex items-center gap-2">
                  <Table className="w-5 h-5 text-art-accent" />
                  <h2 className="font-display text-xl italic font-bold text-white uppercase tracking-wide">
                    {currentTable.name}
                  </h2>
                </div>
                <p className="text-xs text-art-muted mt-1 max-w-xl leading-relaxed">
                  {currentTable.description}
                </p>
              </div>

              {/* Mode toggles */}
              <div className="flex bg-art-dark p-1 rounded-lg border border-art-border self-start sm:self-auto text-xs font-semibold">
                <button
                  onClick={() => setViewMode('dictionary')}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                    viewMode === 'dictionary' ? 'bg-art-accent text-art-bg font-bold' : 'text-art-muted hover:text-white'
                  }`}
                >
                  <FileCode className="w-3.5 h-3.5" />
                  Data Dictionary
                </button>
                <button
                  onClick={() => setViewMode('sample')}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                    viewMode === 'sample' ? 'bg-art-accent text-art-bg font-bold' : 'text-art-muted hover:text-white'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  Sample Rows
                </button>
              </div>
            </div>

            {/* Table wrapper */}
            <div className="overflow-x-auto">
              {viewMode === 'dictionary' ? (
                <table className="min-w-full text-left text-xs">
                  <thead className="bg-art-dark/60 text-art-muted font-semibold border-b border-art-border">
                    <tr>
                      <th className="px-4 py-3 font-mono text-[10px] uppercase">Column Name</th>
                      <th className="px-4 py-3 font-mono text-[10px] uppercase">Data Type</th>
                      <th className="px-4 py-3 font-mono text-[10px] uppercase">Constraints</th>
                      <th className="px-4 py-3 font-mono text-[10px] uppercase">Business Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-art-border/60 text-art-text">
                    {currentTable.columns.map(col => (
                      <tr key={col.name} className="hover:bg-art-dark/30 transition-colors">
                        <td className="px-4 py-3 font-mono font-bold text-white">{col.name}</td>
                        <td className="px-4 py-3 font-mono">
                          <span className="text-art-accent bg-art-accent/15 border border-art-accent/25 px-2 py-0.5 rounded text-[11px] font-bold">
                            {col.type}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full border ${
                            col.constraint.includes('PRIMARY') ? 'bg-art-accent/10 text-art-accent border-art-accent/30' :
                            col.constraint.includes('FOREIGN') ? 'bg-white/10 text-white border-white/20' :
                            'bg-art-dark text-art-muted border-art-border'
                          }`}>
                            {col.constraint}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-art-muted max-w-xs sm:max-w-md leading-relaxed">{col.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <table className="min-w-full text-left text-xs font-mono border border-art-border rounded-xl">
                  <thead className="bg-art-dark/60 text-art-muted font-semibold border-b border-art-border">
                    <tr>
                      {Object.keys(currentTable.sampleRows[0] || {}).map(k => (
                        <th key={k} className="px-4 py-3 text-[10px] uppercase">{k}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-art-border/60 text-art-text">
                    {currentTable.sampleRows.map((row, idx) => (
                      <tr key={idx} className="hover:bg-art-dark/30 transition-colors">
                        {Object.keys(row).map(key => {
                          const val = row[key];
                          return (
                            <td key={key} className="px-4 py-3 truncate max-w-[200px]" title={String(val)}>
                              {val === null ? (
                                <span className="text-art-muted/40 italic">NULL</span>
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
              )}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-art-border flex flex-col sm:flex-row sm:items-center justify-between text-[11px] font-mono text-art-muted">
            <span>MySQL 3NF Schema compliance validated</span>
            <span>Relationships linked: PK / FK active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
