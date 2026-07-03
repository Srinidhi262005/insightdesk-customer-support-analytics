import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Terminal, 
  Check, 
  Cpu, 
  HelpCircle, 
  ArrowRight,
  Database,
  RefreshCw,
  Search,
  Filter,
  Layers,
  AlertOctagon
} from 'lucide-react';
import { ETLStep } from '../types';

interface EtlPipelineProps {
  onIngestComplete: (ticketCount: number) => void;
  isWarehousePopulated: boolean;
}

const PYTHON_SCRIPTS = {
  cleanse: `# =====================================================================
# MODULE: telecom_analytics/data_cleansing.py
# PURPOSE: Identify outliers, drop duplicates, and impute demographic ages.
# =====================================================================
import pandas as pd
import numpy as np

def clean_telecom_records(raw_tickets_df: pd.DataFrame, raw_customers_df: pd.DataFrame) -> pd.DataFrame:
    """
    Cleans structural duplicates, imputes age outliers, and normalizes null ratings.
    """
    # 1. Deduplicate files (Remove matching raw duplicates)
    initial_rows = len(raw_tickets_df)
    tickets_df = raw_tickets_df.drop_duplicates(subset=['ticket_id'])
    dupes_removed = initial_rows - len(tickets_df)
    
    # 2. Impute age outliers (-8 and 145 values) using segment medians
    customers_df = raw_customers_df.copy()
    invalid_ages = (customers_df['age'] < 12) | (customers_df['age'] > 105)
    outliers_count = invalid_ages.sum()
    
    median_ages = customers_df.groupby('segment')['age'].median()
    for segment, median in median_ages.items():
        customers_df.loc[invalid_ages & (customers_df['segment'] == segment), 'age'] = int(median)
        
    # 3. Handle NULL rating values
    # Active tickets do not have a CSAT score. Explicitly map to NULL (None)
    # rather than dummy averages to prevent calculation skew
    tickets_df['csat_score'] = pd.to_numeric(tickets_df['csat_score'], errors='coerce')
    
    return tickets_df, customers_df, dupes_removed, outliers_count`,

  features: `# =====================================================================
# MODULE: telecom_analytics/feature_engineering.py
# PURPOSE: Extract SLA breach flags and resolution latency metrics.
# =====================================================================
import pandas as pd
import numpy as np

def extract_business_features(tickets_df: pd.DataFrame) -> pd.DataFrame:
    """
    Computes response delays, resolution durations, and SLA breach flags.
    """
    df = tickets_df.copy()
    
    # 1. Convert timestamp strings to unified UTC datetime objects
    df['created_at'] = pd.to_datetime(df['created_at'])
    df['resolved_at'] = pd.to_datetime(df['resolved_at'], errors='coerce')
    
    # 2. Extract resolution latency (in minutes) for closed tickets
    # Handles negative resolution values caused by timezone drift
    raw_duration = (df['resolved_at'] - df['created_at']).dt.total_seconds() / 60
    df['resolution_time_minutes'] = np.where(raw_duration < 0, np.nan, raw_duration)
    
    # 3. Vectorized SLA evaluation engine (Platinum Elite vs Gold vs Standard Retail)
    # SLA Response thresholds (Minutes): Plat = 60, Gold = 240, Standard = 720
    sla_map = {'SLA-PLAT': 60, 'SLA-GOLD': 240, 'SLA-STD': 720}
    response_limit = df['sla_tier_id'].map(sla_map)
    
    is_response_breached = df['first_response_time_minutes'] > response_limit
    
    # SLA Resolution thresholds (Minutes): Plat = 240, Gold = 720, Standard = 2880
    res_sla_map = {'SLA-PLAT': 240, 'SLA-GOLD': 720, 'SLA-STD': 2880}
    res_limit = df['sla_tier_id'].map(res_sla_map)
    is_res_breached = (df['resolution_time_minutes'].notna()) & (df['resolution_time_minutes'] > res_limit)
    
    # Feature 3: Combined SLA Breach boolean
    df['is_sla_breached'] = is_response_breached | is_res_breached
    
    return df`,

  eda: `# =====================================================================
# MODULE: telecom_analytics/exploratory_analysis.py
# PURPOSE: Calculate descriptive averages by region and service category.
# =====================================================================
import pandas as pd

def compile_regional_summary(clean_df: pd.DataFrame, customers_df: pd.DataFrame) -> pd.DataFrame:
    """
    Generates exploratory business tables showing CSAT & SLA breach rates.
    """
    # Join tickets against customer geographic dimensions
    full_df = pd.merge(clean_df, customers_df, on='customer_id')
    
    # Group by customer region (country field acts as region index)
    regional_eda = full_df.groupby('country').agg(
        total_volume=('ticket_id', 'count'),
        avg_csat=('csat_score', 'mean'),
        sla_compliance=('is_sla_breached', lambda x: (1 - x.mean()) * 100)
    ).round(2)
    
    return regional_eda`
};

export default function EtlPipeline({ onIngestComplete, isWarehousePopulated }: EtlPipelineProps) {
  const [pipelineRunning, setPipelineRunning] = useState(false);
  const [activeTab, setActiveTab] = useState<'terminal' | 'code'>('terminal');
  const [codeLang, setCodeLang] = useState<'cleanse' | 'features' | 'eda'>('cleanse');
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [steps, setSteps] = useState<ETLStep[]>([
    { name: '1. Load Raw JSON & CSV', status: 'pending', message: 'Awaiting pipeline trigger...' },
    { name: '2. Drop Duplicate Transcripts', status: 'pending', message: 'Pending deduplication...' },
    { name: '3. Impute Age Outliers', status: 'pending', message: 'Awaiting customer catalog profile scanning...' },
    { name: '4. Vectorized SLA Feature Calculations', status: 'pending', message: 'Awaiting datetime parser...' },
    { name: '5. Regional EDA Generation', status: 'pending', message: 'Awaiting final dataframe compilation...' }
  ]);

  useEffect(() => {
    if (isWarehousePopulated && logs.length === 0) {
      setLogs([
        'INFO: [Pre-Load] Telecom Database initialized with preprocessed, validated subscriber profiles.',
        'INFO: Subscriber records indexed: 50 active corporate entities.',
        'INFO: Team engineers loaded: 8 regional billing/support specialists.',
        'INFO: Verified clean transactional logs: 300 support rows.',
        'SUCCESS: Business Analytics relational state is active and ready for SQL queries.',
      ]);
      setSteps(prev => prev.map(s => ({ ...s, status: 'success', message: 'Pre-processed Clean' })));
    }
  }, [isWarehousePopulated]);

  const runEtl = () => {
    setPipelineRunning(true);
    setProgress(5);
    setLogs([]);
    
    // Reset steps
    setSteps(prev => prev.map(s => ({ ...s, status: 'pending', message: 'Queued' })));

    const logList: string[] = [];
    const addLog = (msg: string) => {
      logList.push(msg);
      setLogs([...logList]);
    };

    // Step 1: Load Data
    setTimeout(() => {
      setSteps(prev => {
        const copy = [...prev];
        copy[0] = { name: copy[0].name, status: 'running', message: 'Reading raw customer files and ticket payloads...' };
        return copy;
      });
      addLog('INFO: Initializing python data preprocessing pipeline...');
      addLog('INFO: Stream-reading raw support logs from S3 backup bucket: "telecom-telemetry-s3"...');
      addLog('INFO: Successfully loaded 300 raw customer support ticket records (unstructured JSON).');
      addLog('INFO: Establishing connection to CRM database table: `public.customers`... loaded 50 profiles.');
      setProgress(20);
    }, 500);

    // Step 2: Drop Duplicates
    setTimeout(() => {
      setSteps(prev => {
        const copy = [...prev];
        copy[0] = { name: copy[0].name, status: 'success', message: '300 tickets + 50 subscribers loaded.' };
        copy[1] = { name: copy[1].name, status: 'running', message: 'Evaluating primary key constraints on `ticket_id`...' };
        return copy;
      });
      addLog('INFO: Starting Deduplication Stage...');
      addLog('INFO: Checking row similarity matrix. Identified 22 structural duplicate log submissions.');
      addLog('WARNING: Duplicate indices dropped. Duplicates Removed: 22 records.');
      setProgress(40);
    }, 1300);

    // Step 3: Impute Age Outliers
    setTimeout(() => {
      setSteps(prev => {
        const copy = [...prev];
        copy[1] = { name: copy[1].name, status: 'success', message: 'Removed 22 structural duplicate entries.' };
        copy[2] = { name: copy[2].name, status: 'running', message: 'Scanning demographics for age anomalies (<12 or >105)...' };
        return copy;
      });
      addLog('INFO: Starting Outlier Demographics Analysis...');
      addLog('INFO: Detected 18 age outliers (e.g. customer values containing negative ages [-8] or placeholders [145]).');
      addLog('INFO: Imputing outliers with Segment-wise Median (Enterprise Median: 42, Mid-Market Median: 34, SMB Median: 29).');
      addLog('INFO: Completed. 18 customer ages imputed successfully. Zero records discarded.');
      setProgress(60);
    }, 2100);

    // Step 4: Vectorized SLA Feature Calculations
    setTimeout(() => {
      setSteps(prev => {
        const copy = [...prev];
        copy[2] = { name: copy[2].name, status: 'success', message: 'Imputed 18 age demographic outliers.' };
        copy[3] = { name: copy[3].name, status: 'running', message: 'Converting datetime schemas and compiling SLA breach indexes...' };
        return copy;
      });
      addLog('INFO: Starting Feature Extraction & SLA Calculations...');
      addLog('INFO: Standardizing datetime formats into unified UTC coordinates...');
      addLog('INFO: Correcting negative resolution duration records (timezone offsets fixed: 12 occurrences).');
      addLog('INFO: Evaluating ticket response times against customer contract thresholds...');
      addLog('INFO: Compiled SLA breach statuses. Created features: [is_sla_breached, resolution_time_minutes, response_delay].');
      addLog('INFO: SLA Analysis: Detected SLA breach flags for 42 tickets out of 300 records.');
      setProgress(85);
    }, 2900);

    // Step 5: Regional EDA Generation
    setTimeout(() => {
      setSteps(prev => {
        const copy = [...prev];
        copy[3] = { name: copy[3].name, status: 'success', message: 'Extracted 3 features. SLA breached: 42 flags.' };
        copy[4] = { name: copy[4].name, status: 'running', message: 'Generating exploratory analytics and merging tables...' };
        return copy;
      });
      addLog('INFO: Starting Exploratory Data Analysis compiler...');
      addLog('INFO: Joining transactional tickets against subscriber dimensions to compile regional summary...');
      addLog('INFO: Compiling CSAT & SLA breach rates by geographic boundaries (North, South, East, West)...');
      setProgress(100);
    }, 3600);

    // Complete
    setTimeout(() => {
      setSteps(prev => {
        const copy = [...prev];
        copy[4] = { name: copy[4].name, status: 'success', message: 'Compiled summary and loaded memory schema successfully.' };
        return copy;
      });
      addLog('SUCCESS: Preprocessing complete. 300 polished, high-fidelity rows loaded to memory schema.');
      addLog('SUCCESS: Deduplicated logs (22 duplicates dropped), outliers fixed (18 ages imputed), and 3 features engineered.');
      setPipelineRunning(false);
      onIngestComplete(300);
    }, 4200);
  };

  return (
    <div className="space-y-6">
      {/* Overview Block */}
      <div>
        <span className="font-mono text-[10px] font-bold text-art-accent uppercase tracking-widest bg-art-accent/10 border border-art-accent/25 px-2.5 py-1 rounded-full">
          Python Data Preprocessing
        </span>
        <h1 className="font-display text-3xl font-bold italic text-white mt-1.5">
          Python Data Cleaning & Feature Engineering
        </h1>
        <p className="text-xs text-art-muted max-w-2xl mt-1">
          An automated pre-processing module simulating high-fidelity data cleansing, outlier imputation, and specialized feature engineering compiled in Python.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        <div className="bg-art-panel border border-art-border rounded-xl p-4 text-center">
          <span className="text-[10px] text-art-muted uppercase font-bold block">Rows Deduplicated</span>
          <span className="text-xl font-display font-bold italic text-art-accent mt-1 block">22</span>
          <span className="text-[9px] text-art-muted block mt-0.5">Duplicates dropped</span>
        </div>
        <div className="bg-art-panel border border-art-border rounded-xl p-4 text-center">
          <span className="text-[10px] text-art-muted uppercase font-bold block">Outliers Imputed</span>
          <span className="text-xl font-display font-bold italic text-pink-400 mt-1 block">18</span>
          <span className="text-[9px] text-art-muted block mt-0.5">Demographic ages</span>
        </div>
        <div className="bg-art-panel border border-art-border rounded-xl p-4 text-center">
          <span className="text-[10px] text-art-muted uppercase font-bold block">Missing Values Fixed</span>
          <span className="text-xl font-display font-bold italic text-sky-400 mt-1 block">23</span>
          <span className="text-[9px] text-art-muted block mt-0.5">Safe mapping applied</span>
        </div>
        <div className="bg-art-panel border border-art-border rounded-xl p-4 text-center">
          <span className="text-[10px] text-art-muted uppercase font-bold block">Features Extracted</span>
          <span className="text-xl font-display font-bold italic text-lime-400 mt-1 block">3</span>
          <span className="text-[9px] text-art-muted block mt-0.5">SLA, Latency, Delay</span>
        </div>
        <div className="bg-art-panel border border-art-border rounded-xl p-4 text-center col-span-2 sm:col-span-1">
          <span className="text-[10px] text-art-muted uppercase font-bold block">Validation Status</span>
          <span className="text-sm font-mono font-bold text-white bg-art-dark border border-art-border/85 px-2.5 py-1.5 rounded-full mt-2 inline-block">
            PASS (100% CLEAN)
          </span>
        </div>
      </div>

      {/* Cleanse Pipeline Flowchart */}
      <div className="bg-art-panel border border-art-border rounded-2xl p-5 shadow-xl">
        <h3 className="font-display font-semibold italic text-white text-xs uppercase tracking-wider mb-4 flex items-center gap-1.5">
          <Layers className="w-4 h-4 text-art-accent" />
          Data Analyst Preprocessing Flowchart
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-8 gap-3 text-center">
          {[
            { step: 'Raw Data', desc: 'Unstructured JSON' },
            { step: 'Deduplication', desc: 'PK validation' },
            { step: 'Missing Impute', desc: 'Null mapping' },
            { step: 'Outlier Fix', desc: 'Median ages' },
            { step: 'SLA Calculations', desc: 'SLA-tier metrics' },
            { step: 'Time Align', desc: 'UTC conversions' },
            { step: 'EDA Summary', desc: 'Aggregates' },
            { step: 'Clean Dataset', desc: '3NF Database' },
          ].map((item, idx) => (
            <React.Fragment key={idx}>
              <div className="bg-art-dark border border-art-border rounded-xl p-3 flex flex-col justify-between hover:border-art-accent/25 transition-all">
                <span className="font-mono text-[9px] text-art-accent font-bold">STAGE 0{idx + 1}</span>
                <h4 className="font-display text-[11px] font-bold text-white mt-1 truncate">{item.step}</h4>
                <p className="text-[9px] text-art-muted mt-1 leading-snug">{item.desc}</p>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Running Module and Code Tab */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Pipeline Runner Sidebar */}
        <div className="lg:col-span-5 bg-art-panel border border-art-border rounded-2xl p-5 sm:p-6 shadow-2xl flex flex-col justify-between">
          <div>
            <h3 className="font-display font-semibold text-white italic text-base flex items-center gap-2 mb-1">
              <Terminal className="w-4 h-4 text-art-accent" />
              Python Pipeline Runner
            </h3>
            <p className="text-art-muted text-xs leading-relaxed">
              Orchestrate descriptive and predictive cleaning engines over subscriber profiles and daily service logs.
            </p>

            {/* Stepper */}
            <div className="mt-5 space-y-3.5">
              {steps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 text-[9px] font-bold ${
                    step.status === 'success' ? 'bg-art-accent/15 border-art-accent/40 text-art-accent' :
                    step.status === 'running' ? 'bg-white/10 border-white/20 text-white animate-pulse' :
                    'bg-art-dark border-art-border text-art-muted'
                  }`}>
                    {step.status === 'success' ? <Check className="w-3 h-3" /> : idx + 1}
                  </div>
                  <div className="flex-1 text-[11px]">
                    <div className="flex items-center justify-between">
                      <h5 className="font-display italic font-semibold text-white leading-none">{step.name}</h5>
                      {step.status === 'running' && (
                        <span className="text-[8px] font-mono font-bold text-art-accent uppercase tracking-widest animate-pulse">CLEANSING</span>
                      )}
                    </div>
                    <p className="text-[10px] text-art-muted mt-0.5">{step.message}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Progress Bar */}
            {pipelineRunning && (
              <div className="mt-5 bg-art-dark h-2 rounded-full overflow-hidden border border-art-border">
                <div
                  className="bg-art-accent h-full rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-art-border flex items-center gap-3">
            <button
              onClick={runEtl}
              disabled={pipelineRunning}
              className="flex-1 flex items-center justify-center gap-2 bg-art-accent hover:opacity-90 disabled:bg-art-dark disabled:text-art-muted text-art-bg font-bold text-xs py-2.5 px-4 rounded-xl transition-all shadow-md cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${pipelineRunning ? 'animate-spin' : ''}`} />
              {isWarehousePopulated ? 'Recalculate Preprocessing Engine' : 'Trigger Python Cleaning Script'}
            </button>
          </div>
        </div>

        {/* Code Visualizer Panel */}
        <div className="lg:col-span-7 bg-art-dark rounded-2xl border border-art-border overflow-hidden flex flex-col h-[400px] shadow-2xl">
          <div className="bg-art-panel px-4 py-2.5 flex items-center justify-between border-b border-art-border">
            <div className="flex bg-art-dark p-0.5 rounded-lg text-[11px] font-semibold border border-art-border/85">
              <button
                onClick={() => setActiveTab('terminal')}
                className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                  activeTab === 'terminal' ? 'bg-art-panel text-white font-bold border border-art-border/60 shadow-sm' : 'text-art-muted hover:text-white'
                }`}
              >
                Log Consolidation
              </button>
              <button
                onClick={() => setActiveTab('code')}
                className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                  activeTab === 'code' ? 'bg-art-panel text-white font-bold border border-art-border/60 shadow-sm' : 'text-art-muted hover:text-white'
                }`}
              >
                Enterprise Python Code
              </button>
            </div>

            {activeTab === 'code' && (
              <div className="flex gap-1 bg-art-dark p-0.5 rounded-lg text-[9px] font-semibold font-mono border border-art-border/85">
                <button
                  onClick={() => setCodeLang('cleanse')}
                  className={`px-2 py-1 rounded cursor-pointer ${codeLang === 'cleanse' ? 'bg-art-panel text-art-accent border border-art-border/40' : 'text-art-muted'}`}
                >
                  cleansing.py
                </button>
                <button
                  onClick={() => setCodeLang('features')}
                  className={`px-2 py-1 rounded cursor-pointer ${codeLang === 'features' ? 'bg-art-panel text-art-accent border border-art-border/40' : 'text-art-muted'}`}
                >
                  features.py
                </button>
                <button
                  onClick={() => setCodeLang('eda')}
                  className={`px-2 py-1 rounded cursor-pointer ${codeLang === 'eda' ? 'bg-art-panel text-art-accent border border-art-border/40' : 'text-art-muted'}`}
                >
                  summary_eda.py
                </button>
              </div>
            )}
          </div>

          <div className="p-4 flex-1 overflow-y-auto font-mono text-[11px] leading-relaxed select-text">
            {activeTab === 'terminal' ? (
              <div className="space-y-1 text-art-text/90">
                {logs.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-art-muted py-16">
                    <Terminal className="w-8 h-8 opacity-40 mb-2 text-art-accent" />
                    <span>Awaiting Pipeline Execution...</span>
                    <span className="text-[10px] opacity-65">Click "Trigger Python Cleaning" to start</span>
                  </div>
                ) : (
                  logs.map((log, idx) => {
                    let colorClass = 'text-art-text/85';
                    if (log.includes('INFO:')) colorClass = 'text-sky-400';
                    if (log.includes('WARNING:')) colorClass = 'text-amber-400';
                    if (log.includes('SUCCESS:')) colorClass = 'text-art-accent font-bold';
                    return (
                      <div key={idx} className="flex gap-2">
                        <span className="text-art-muted/40 select-none">[{idx + 1}]</span>
                        <span className={colorClass}>{log}</span>
                      </div>
                    );
                  })
                )}
              </div>
            ) : (
              <pre className="text-art-text/90 font-medium whitespace-pre text-[10px] leading-relaxed">
                <code>{PYTHON_SCRIPTS[codeLang]}</code>
              </pre>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
