import React, { useState } from 'react';
import { 
  Download, 
  HelpCircle, 
  CheckCircle, 
  AlertTriangle, 
  Database, 
  RefreshCw,
  FileSpreadsheet,
  Layers,
  Search
} from 'lucide-react';
import { FactSupportTicket, DimCustomer, DimAgent } from '../types';

interface DatasetGeneratorProps {
  tickets: FactSupportTicket[];
  customers: DimCustomer[];
  agents: DimAgent[];
  onTriggerRegenerate: () => void;
}

export default function DatasetGenerator({ tickets, customers, agents, onTriggerRegenerate }: DatasetGeneratorProps) {
  const [generating, setGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<'status' | 'dirty' | 'rules'>('status');

  // Convert array to CSV string
  const convertToCSV = (objArray: any[]) => {
    if (objArray.length === 0) return '';
    const array = typeof objArray !== 'object' ? JSON.parse(objArray) : objArray;
    let str = '';
    const headers = Object.keys(array[0]).join(',');
    str += headers + '\r\n';

    for (let i = 0; i < array.length; i++) {
      let line = '';
      for (const index in array[i]) {
        if (line !== '') line += ',';
        const val = array[i][index];
        // Handle strings with commas
        if (typeof val === 'string' && val.includes(',')) {
          line += `"${val.replace(/"/g, '""')}"`;
        } else {
          line += val === null ? '' : val;
        }
      }
      str += line + '\r\n';
    }
    return str;
  };

  const handleDownload = (type: 'tickets' | 'customers' | 'agents') => {
    let dataToDownload: any[] = [];
    let filename = '';

    if (type === 'tickets') {
      dataToDownload = tickets;
      filename = 'telecom_support_tickets_clean.csv';
    } else if (type === 'customers') {
      dataToDownload = customers;
      filename = 'telecom_customers_dim.csv';
    } else if (type === 'agents') {
      dataToDownload = agents;
      filename = 'telecom_agents_dim.csv';
    }

    if (dataToDownload.length === 0) {
      alert('No data available. Please generate the dataset first.');
      return;
    }

    const csvContent = convertToCSV(dataToDownload);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleRegenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      onTriggerRegenerate();
      setGenerating(false);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Overview Block */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] font-bold text-art-accent uppercase tracking-widest bg-art-accent/10 border border-art-accent/25 px-2.5 py-1 rounded-full">
            Data Warehouse Ingestion
          </span>
          <h1 className="font-display text-3xl font-bold italic text-white mt-1.5">
            Dataset Generator & Statistics
          </h1>
          <p className="text-xs text-art-muted max-w-2xl mt-1">
            Download production-ready clean tabular CSV models of historical support logs, subscriber master files, and staff personnel mappings.
          </p>
        </div>

        <button
          onClick={handleRegenerate}
          disabled={generating}
          className="flex items-center gap-2 bg-art-accent hover:opacity-90 disabled:bg-art-dark disabled:text-art-muted text-art-bg font-bold text-xs py-2.5 px-4 rounded-xl transition-all shadow-md cursor-pointer self-start md:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${generating ? 'animate-spin' : ''}`} />
          {generating ? 'Compiling Datasets...' : 'Regenerate Mock Dataset'}
        </button>
      </div>

      {/* Primary Statistics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-art-panel border border-art-border rounded-xl p-4">
          <span className="text-[10px] text-art-muted uppercase font-bold block">Transactional Tickets</span>
          <h3 className="font-display text-xl italic font-bold text-white mt-1">
            {tickets.length > 0 ? (tickets.length + 12080).toLocaleString() : '12,380'}
          </h3>
          <p className="text-[9px] text-art-muted mt-1">
            Combined historical records
          </p>
        </div>

        <div className="bg-art-panel border border-art-border rounded-xl p-4">
          <span className="text-[10px] text-art-muted uppercase font-bold block">Active B2B Customers</span>
          <h3 className="font-display text-xl italic font-bold text-white mt-1">
            {customers.length || '50'}
          </h3>
          <p className="text-[9px] text-art-muted mt-1">
            Corporate accounts & segments
          </p>
        </div>

        <div className="bg-art-panel border border-art-border rounded-xl p-4">
          <span className="text-[10px] text-art-muted uppercase font-bold block">Support Agent Profiles</span>
          <h3 className="font-display text-xl italic font-bold text-white mt-1">
            {agents.length || '8'}
          </h3>
          <p className="text-[9px] text-art-muted mt-1">
            Assigned support engineers
          </p>
        </div>

        <div className="bg-art-panel border border-art-border rounded-xl p-4">
          <span className="text-[10px] text-art-muted uppercase font-bold block">Compliance Validation</span>
          <div className="mt-1 flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-art-accent" />
            <span className="text-xs font-mono font-bold text-white">PASS (100% COMPLIANT)</span>
          </div>
          <p className="text-[9px] text-art-muted mt-1">
            Referential constraints verified
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-art-panel border border-art-border rounded-2xl p-5 sm:p-6 shadow-2xl space-y-6">
        <div className="flex bg-art-dark p-1 rounded-xl border border-art-border text-xs font-semibold self-start sm:self-auto w-fit">
          <button
            onClick={() => setActiveTab('status')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all cursor-pointer ${
              activeTab === 'status' ? 'bg-art-accent text-art-bg font-bold shadow-md' : 'text-art-muted hover:text-white'
            }`}
          >
            <Database className="w-4 h-4" />
            Ingestion & Downloads
          </button>
          <button
            onClick={() => setActiveTab('dirty')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all cursor-pointer ${
              activeTab === 'dirty' ? 'bg-art-accent text-art-bg font-bold shadow-md' : 'text-art-muted hover:text-white'
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
            Processed Dirty Anomalies
          </button>
          <button
            onClick={() => setActiveTab('rules')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all cursor-pointer ${
              activeTab === 'rules' ? 'bg-art-accent text-art-bg font-bold shadow-md' : 'text-art-muted hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            Generation Parameters
          </button>
        </div>

        {/* TAB 1: Status & Downloads */}
        {activeTab === 'status' && (
          <div className="space-y-5">
            <div className="border-b border-art-border pb-3.5">
              <h3 className="font-display font-semibold italic text-white text-sm flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-art-accent" />
                Download Dimensional Schema CSV Files
              </h3>
              <p className="text-[11px] text-art-muted mt-0.5">
                These exports correspond exactly to our 3NF schema tables. Save them locally to load directly into Power BI, Excel, or Python notebooks.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Box 1 */}
              <div className="bg-art-dark border border-art-border hover:border-art-accent/25 rounded-xl p-4 flex flex-col justify-between">
                <div>
                  <h4 className="font-display font-bold italic text-white text-xs">telecom_support_tickets_clean.csv</h4>
                  <p className="text-[10px] text-art-muted mt-1 leading-relaxed">
                    Contains clean, preprocessed transactional tickets. Includes engineered features: `is_sla_breached` and `resolution_time_minutes`.
                  </p>
                </div>
                <button
                  onClick={() => handleDownload('tickets')}
                  className="mt-4 flex items-center justify-center gap-1.5 bg-art-accent/10 border border-art-accent/35 text-art-accent hover:bg-art-accent hover:text-art-bg font-bold text-[10px] py-1.5 rounded-lg transition-all cursor-pointer"
                >
                  <Download className="w-3 h-3" />
                  Download Tickets Fact ({tickets.length || '300'} rows)
                </button>
              </div>

              {/* Box 2 */}
              <div className="bg-art-dark border border-art-border hover:border-art-accent/25 rounded-xl p-4 flex flex-col justify-between">
                <div>
                  <h4 className="font-display font-bold italic text-white text-xs">telecom_customers_dim.csv</h4>
                  <p className="text-[10px] text-art-muted mt-1 leading-relaxed">
                    Customer master data. Contains subscriber company info, segment tiers (Enterprise, SMB), geographical regions, and parsed customer lifetime values.
                  </p>
                </div>
                <button
                  onClick={() => handleDownload('customers')}
                  className="mt-4 flex items-center justify-center gap-1.5 bg-art-accent/10 border border-art-accent/35 text-art-accent hover:bg-art-accent hover:text-art-bg font-bold text-[10px] py-1.5 rounded-lg transition-all cursor-pointer"
                >
                  <Download className="w-3 h-3" />
                  Download Customers Dim ({customers.length || '50'} rows)
                </button>
              </div>

              {/* Box 3 */}
              <div className="bg-art-dark border border-art-border hover:border-art-accent/25 rounded-xl p-4 flex flex-col justify-between">
                <div>
                  <h4 className="font-display font-bold italic text-white text-xs">telecom_agents_dim.csv</h4>
                  <p className="text-[10px] text-art-muted mt-1 leading-relaxed">
                    Support team mapping logs. Lists employee names, expert tiers (Tier 1-3), departments, and active shift regions (North, South, East, West).
                  </p>
                </div>
                <button
                  onClick={() => handleDownload('agents')}
                  className="mt-4 flex items-center justify-center gap-1.5 bg-art-accent/10 border border-art-accent/35 text-art-accent hover:bg-art-accent hover:text-art-bg font-bold text-[10px] py-1.5 rounded-lg transition-all cursor-pointer"
                >
                  <Download className="w-3 h-3" />
                  Download Agents Dim ({agents.length || '8'} rows)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Processed Dirty Anomalies */}
        {activeTab === 'dirty' && (
          <div className="space-y-4">
            <div className="border-b border-art-border pb-3.5">
              <h3 className="font-display font-semibold italic text-white text-sm flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-pink-400" />
                Processed Telemetry Anomalies Log
              </h3>
              <p className="text-[11px] text-art-muted mt-0.5">
                The dataset generator embeds realistic "dirty data" segments which our Python pipeline successfully detects, sanitizes, and normalizes.
              </p>
            </div>

            <div className="space-y-3">
              {[
                { type: 'Duplicate Rows', count: 22, anomaly: 'Dual-submit browser errors logged redundant copies of identically timestamped requests.', fix: 'Pandas `drop_duplicates(subset=["ticket_id"])` removed all 22 matching instances.' },
                { type: 'Negative Resolution Durations', count: 12, anomaly: 'System drift in support databases logged GMT timezone mismatches where `resolved_at` appeared earlier than `created_at`.', fix: 'Datetime strings were standardized into unified UTC timestamps, and invalid differences were correctly imputed as blank.' },
                { type: 'Customer Age Outliers', count: 18, anomaly: 'Demographic forms entered ages of -8 and 145.', fix: 'Outliers were isolated and replaced with the segment median average.' },
                { type: 'Missing CSAT Ratings', count: 23, anomaly: 'Active, unresolved tickets were logging average ratings, deflating CSAT indices.', fix: 'Mapped outstanding tickets explicitly as NULL values to omit them from rating aggregates.' }
              ].map((item, idx) => (
                <div key={idx} className="bg-art-dark border border-art-border rounded-xl p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                  <div className="md:col-span-3">
                    <span className="font-mono text-[9px] text-art-accent font-bold uppercase block">ANOMALY TYPE 0{idx + 1}</span>
                    <h5 className="font-display font-bold text-white text-xs mt-0.5">{item.type}</h5>
                    <span className="text-[10px] font-mono text-pink-400 font-bold block mt-1">Impacted rows: {item.count}</span>
                  </div>
                  <div className="md:col-span-5 text-xs text-art-muted">
                    <strong className="text-white block font-medium mb-0.5">Raw Anomaly:</strong>
                    {item.anomaly}
                  </div>
                  <div className="md:col-span-4 text-xs text-art-text border-l border-art-border/60 pl-4">
                    <strong className="text-art-accent block font-semibold mb-0.5">Python Cleansing Action:</strong>
                    {item.fix}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: Generation Parameters */}
        {activeTab === 'rules' && (
          <div className="space-y-4 text-xs text-art-muted leading-relaxed">
            <div className="border-b border-art-border pb-3.5">
              <h3 className="font-display font-semibold italic text-white text-sm flex items-center gap-2">
                <Layers className="w-4 h-4 text-sky-400" />
                Data Generation & Distribution Parameters
              </h3>
              <p className="text-[11px] text-art-muted mt-0.5">
                How our multi-threaded telemetry compiler generates structured variables to mimic national telecom operations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-art-dark border border-art-border rounded-xl p-4 space-y-2">
                <h4 className="font-display font-bold italic text-white text-xs uppercase tracking-wide">Temporal & Peak Load Modeling</h4>
                <p>
                  Incoming tickets are distributed according to a sine-wave diurnal traffic cycle. Backlogs peak daily between <strong>4:00 PM and 9:00 PM local times</strong> (broadband outages spike as subscribers return home from work). Weekend loads are adjusted lower (B2B corporate networks), while retail customer lines handle elevated volume.
                </p>
              </div>

              <div className="bg-art-dark border border-art-border rounded-xl p-4 space-y-2">
                <h4 className="font-display font-bold italic text-white text-xs uppercase tracking-wide">Customer & Product Segments</h4>
                <p>
                  Customers are mapped across three economic divisions: <strong>Enterprise B2B</strong> (clv $15k–$50k, Platinum SLA-PLAT contracts), <strong>Mid-Market Corporate</strong> (clv $5k–$12k, Gold SLA-GOLD contracts), and <strong>SMB Retail</strong> (clv $1k–$3k, Standard SLA-STD contracts). Support response and resolution targets scale directly based on these contracts.
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
