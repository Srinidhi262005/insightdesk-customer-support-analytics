import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Database, 
  Terminal, 
  Code, 
  HelpCircle, 
  Award, 
  Sparkles,
  FileText,
  Milestone,
  CheckCircle,
  Lightbulb,
  Building,
  HeartHandshake
} from 'lucide-react';

import ExecutiveDashboard from './components/ExecutiveDashboard';
import BusinessInsights from './components/BusinessInsights';
import SqlBusinessAnalysis from './components/SqlBusinessAnalysis';
import EtlPipeline from './components/EtlPipeline';
import SchemaExplorer from './components/SchemaExplorer';
import DatasetGenerator from './components/DatasetGenerator';
import ReportsViewer from './components/ReportsViewer';
import DevelopmentJourney from './components/DevelopmentJourney';

import { SLA_TIERS, PRODUCTS, AGENTS, generateCustomers, generateTickets } from './data/mockWarehouse';
import { DimCustomer, FactSupportTicket } from './types';

const TOUR_STEPS = [
  { step: 1, tab: 'dashboard', title: 'Executive Dashboard', desc: 'Review critical business KPIs, SLA compliance rates, regional trends, and monthly support ticket volumes. Notice how we model real-world business challenges.' },
  { step: 2, tab: 'insights', title: 'Business Insights', desc: 'Discover key operational findings and trends. We drill down into region-specific volumes and ticket category anomalies.' },
  { step: 3, tab: 'sql', title: 'SQL Analysis', desc: 'Run interactive queries against the support dataset in our simulated Kimball Star Schema warehouse. Test aggregation and filtering in real-time.' },
  { step: 4, tab: 'etl', title: 'Python Data Cleaning', desc: 'Understand data cleaning, outlier imputation, and exploratory data analysis through a simulated Jupyter Notebook pipeline.' },
  { step: 5, tab: 'schema', title: 'Database Schema', desc: 'Explore the normalized relational database design (3NF dimensions and fact table mapping) that powers the analytics.' },
  { step: 6, tab: 'reports', title: 'Executive Report', desc: 'Read a fully realized presentation deck with data-driven strategic recommendations prepared for leadership.' },
];

export default function App() {
  const [activeModuleTab, setActiveModuleTab] = useState<
    'dashboard' | 'insights' | 'sql' | 'etl' | 'schema' | 'generator' | 'reports' | 'roadmap'
  >('dashboard');
  
  const [tourStep, setTourStep] = useState<number | null>(null);
  
  // Normalized in-memory database state
  const [customers, setCustomers] = useState<DimCustomer[]>([]);
  const [tickets, setTickets] = useState<FactSupportTicket[]>([]);
  const [isWarehousePopulated, setIsWarehousePopulated] = useState(false);

  // Sync tourStep with active tab when user clicks manually
  useEffect(() => {
    if (tourStep !== null) {
      const currentTourStep = TOUR_STEPS.find(s => s.tab === activeModuleTab);
      if (currentTourStep) {
        setTourStep(currentTourStep.step);
      } else {
        // If they click on another tab not in the tour (like generator or roadmap)
        setTourStep(null);
      }
    }
  }, [activeModuleTab]);

  // Initialize and pre-load database state instantly on mount so views are populated
  useEffect(() => {
    const custData = generateCustomers(50);
    setCustomers(custData);
    
    // Automatically pre-load 300 clean telecom records for instant visualization
    const ticketData = generateTickets(custData, 300);
    setTickets(ticketData);
    setIsWarehousePopulated(true);
  }, []);

  const handleIngestComplete = (count: number) => {
    const ticketData = generateTickets(customers, count);
    setTickets(ticketData);
    setIsWarehousePopulated(true);
  };

  return (
    <div id="insightdesk-root" className="min-h-screen bg-art-bg text-art-text font-sans selection:bg-art-accent selection:text-art-bg antialiased flex flex-col">
      {/* Platform Header */}
      <header className="bg-art-bg border-b border-art-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-art-panel border border-art-border flex items-center justify-center text-art-accent shrink-0 shadow-lg">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <span className="font-display italic font-semibold text-2xl text-white tracking-tight">InsightDesk</span>
                <span className="bg-art-accent/15 border border-art-accent/30 text-art-accent text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest">
                  Enterprise Portfolio
                </span>
              </div>
              <p className="text-[10px] text-art-muted uppercase tracking-widest font-mono">B2B Customer Support Analytics Platform</p>
            </div>
          </div>

          {/* Sub-status indicators */}
          <div className="flex items-center gap-6 text-xs font-mono text-art-muted">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-art-accent" />
              <span className="text-art-text">
                Analytics DB: <span className="text-art-accent font-bold">ONLINE (3NF MySQL synced)</span>
              </span>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <span className="text-art-muted uppercase text-[10px]">Data Quality:</span>
              <span className="text-white bg-art-panel border border-art-border px-2 py-0.5 rounded text-[11px] font-bold">
                100% VALIDATED
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Workspace Frame */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
        
        {/* Navigation Tabs bar */}
        <div className="flex bg-art-panel border border-art-border p-1 rounded-2xl shadow-xs overflow-x-auto whitespace-nowrap scrollbar-none self-start max-w-full">
          <button
            onClick={() => setActiveModuleTab('dashboard')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
              activeModuleTab === 'dashboard'
                ? 'bg-art-accent text-art-bg font-bold shadow-md shadow-art-accent/10'
                : 'text-art-muted hover:text-white hover:bg-art-bg/50'
            }`}
          >
            <TrendingUp className="w-4 h-4 shrink-0" />
            Executive Dashboard
          </button>

          <button
            onClick={() => setActiveModuleTab('insights')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
              activeModuleTab === 'insights'
                ? 'bg-art-accent text-art-bg font-bold shadow-md shadow-art-accent/10'
                : 'text-art-muted hover:text-white hover:bg-art-bg/50'
            }`}
          >
            <Lightbulb className="w-4 h-4 shrink-0" />
            Business Insights
          </button>
          
          <button
            onClick={() => setActiveModuleTab('sql')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
              activeModuleTab === 'sql'
                ? 'bg-art-accent text-art-bg font-bold shadow-md shadow-art-accent/10'
                : 'text-art-muted hover:text-white hover:bg-art-bg/50'
            }`}
          >
            <Code className="w-4 h-4 shrink-0" />
            SQL Business Analysis
          </button>

          <button
            onClick={() => setActiveModuleTab('etl')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
              activeModuleTab === 'etl'
                ? 'bg-art-accent text-art-bg font-bold shadow-md shadow-art-accent/10'
                : 'text-art-muted hover:text-white hover:bg-art-bg/50'
            }`}
          >
            <Terminal className="w-4 h-4 shrink-0" />
            Python Data Cleaning
          </button>

          <button
            onClick={() => setActiveModuleTab('schema')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
              activeModuleTab === 'schema'
                ? 'bg-art-accent text-art-bg font-bold shadow-md shadow-art-accent/10'
                : 'text-art-muted hover:text-white hover:bg-art-bg/50'
            }`}
          >
            <Database className="w-4 h-4 shrink-0" />
            Database Schema
          </button>

          <button
            onClick={() => setActiveModuleTab('generator')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
              activeModuleTab === 'generator'
                ? 'bg-art-accent text-art-bg font-bold shadow-md shadow-art-accent/10'
                : 'text-art-muted hover:text-white hover:bg-art-bg/50'
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            Dataset Generator
          </button>

          <button
            onClick={() => setActiveModuleTab('reports')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
              activeModuleTab === 'reports'
                ? 'bg-art-accent text-art-bg font-bold shadow-md shadow-art-accent/10'
                : 'text-art-muted hover:text-white hover:bg-art-bg/50'
            }`}
          >
            <FileText className="w-4 h-4 shrink-0" />
            Reports Portal
          </button>

          <button
            onClick={() => setActiveModuleTab('roadmap')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
              activeModuleTab === 'roadmap'
                ? 'bg-art-accent text-art-bg font-bold shadow-md shadow-art-accent/10'
                : 'text-art-muted hover:text-white hover:bg-art-bg/50'
            }`}
          >
            <Milestone className="w-4 h-4 shrink-0" />
            Development Journey
          </button>
        </div>

        {/* Dynamic Workspace Container */}
        <div className="min-h-[400px]">
          {activeModuleTab === 'dashboard' && (
            <ExecutiveDashboard
              tickets={tickets}
              customers={customers}
              agents={AGENTS}
            />
          )}
          {activeModuleTab === 'insights' && <BusinessInsights />}
          {activeModuleTab === 'sql' && (
            <SqlBusinessAnalysis
              tickets={tickets}
              customers={customers}
              agents={AGENTS}
            />
          )}
          {activeModuleTab === 'etl' && (
            <EtlPipeline
              onIngestComplete={handleIngestComplete}
              isWarehousePopulated={isWarehousePopulated}
            />
          )}
          {activeModuleTab === 'schema' && <SchemaExplorer />}
          {activeModuleTab === 'generator' && (
            <DatasetGenerator
              tickets={tickets}
              customers={customers}
              agents={AGENTS}
              onTriggerRegenerate={() => handleIngestComplete(300)}
            />
          )}
          {activeModuleTab === 'reports' && <ReportsViewer />}
          {activeModuleTab === 'roadmap' && <DevelopmentJourney />}
        </div>

        {/* Recruiter Quick Onboarding / Portfolio Tour */}
        <section className="bg-art-panel border border-art-border rounded-2xl p-6 sm:p-8 text-art-text flex flex-col gap-6 shadow-xl">
          {/* Header Area: Split into Left (Intro) and Right (Why this project note box) */}
          <div className="flex flex-col lg:flex-row justify-between gap-6">
            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-art-dark border border-art-border flex items-center justify-center text-art-accent shadow-sm">
                  <Award className="w-4 h-4" />
                </div>
                <h4 className="font-display italic text-white text-xl font-semibold tracking-tight">5-Minute Portfolio Tour</h4>
                <span className="bg-art-accent/15 border border-art-accent/30 text-art-accent text-[9px] font-bold px-2 py-0.5 rounded-md uppercase tracking-widest font-mono">
                  START HERE
                </span>
              </div>
              <p className="text-art-muted text-sm leading-relaxed max-w-2xl">
                Welcome to InsightDesk.<br />
                This portfolio demonstrates an end-to-end Data Analytics workflow using SQL, Python, Power BI, and executive reporting.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => {
                    setTourStep(1);
                    setActiveModuleTab('dashboard');
                    document.getElementById('insightdesk-root')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-art-accent text-art-bg hover:bg-opacity-90 font-mono font-bold text-xs uppercase tracking-wider transition-all shadow-lg hover:shadow-art-accent/20 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                  ▶ Start Tour
                </button>
              </div>
            </div>

            {/* Recruiter Note Box */}
            <div className="lg:w-96 bg-art-dark/60 border border-art-border rounded-xl p-4 shadow-inner">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-art-accent" />
                <h5 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Why this project?</h5>
              </div>
              <p className="text-art-muted text-[11px] leading-relaxed font-sans">
                This project simulates the complete workflow of a Data Analyst in a telecom support environment—from raw operational data to executive business recommendations.
              </p>
            </div>
          </div>

          {/* Interactive Guided Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              {
                id: 'dashboard',
                icon: TrendingUp,
                title: 'Executive Dashboard',
                desc: 'Review KPIs and business performance.',
              },
              {
                id: 'insights',
                icon: Lightbulb,
                title: 'Business Insights',
                desc: 'Discover key operational findings and trends.',
              },
              {
                id: 'sql',
                icon: Code,
                title: 'SQL Analysis',
                desc: 'See how business questions are solved using SQL.',
              },
              {
                id: 'etl',
                icon: Terminal,
                title: 'Python Data Cleaning',
                desc: 'Understand data cleaning, feature engineering, and EDA.',
              },
              {
                id: 'schema',
                icon: Database,
                title: 'Database Schema',
                desc: 'Explore the normalized relational database design.',
              },
              {
                id: 'reports',
                icon: FileText,
                title: 'Executive Report',
                desc: 'Read recommendations prepared for leadership.',
              },
            ].map((card) => {
              const IconComponent = card.icon;
              const isActive = activeModuleTab === card.id;
              return (
                <button
                  key={card.id}
                  onClick={() => {
                    setActiveModuleTab(card.id as any);
                    document.getElementById('insightdesk-root')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`group text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-art-accent/10 border-art-accent/70 shadow-lg shadow-art-accent/5'
                      : 'bg-art-dark/30 border-art-border hover:border-art-muted hover:bg-art-dark/60'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                      isActive 
                        ? 'bg-art-accent text-art-bg border-transparent' 
                        : 'bg-art-panel border-art-border text-art-muted group-hover:text-white group-hover:border-art-muted'
                    }`}>
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div className="space-y-1">
                      <h5 className={`text-xs font-bold transition-colors ${
                        isActive ? 'text-white' : 'text-art-text group-hover:text-white'
                      }`}>
                        {card.title}
                      </h5>
                      <p className="text-[11px] text-art-muted leading-relaxed group-hover:text-art-text/80 transition-colors">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Suggested Recruiter Flow timeline */}
          <div className="bg-art-dark/40 border border-art-border rounded-xl p-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3.5">
              <div className="flex items-center gap-2">
                <Milestone className="w-4 h-4 text-art-accent" />
                <span className="text-xs font-mono uppercase tracking-wider text-white font-semibold">Suggested Recruiter Flow</span>
              </div>
              <div className="text-[10px] font-mono text-art-accent bg-art-accent/10 border border-art-accent/20 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                Est. Time: 5–7 minutes
              </div>
            </div>

            {/* Timeline Progress Bar (Stepper) */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
              {[
                { step: 1, label: 'Executive Dashboard', tab: 'dashboard' },
                { step: 2, label: 'Business Insights', tab: 'insights' },
                { step: 3, label: 'SQL Analysis', tab: 'sql' },
                { step: 4, label: 'Python Cleaning', tab: 'etl' },
                { step: 5, label: 'Database Schema', tab: 'schema' },
                { step: 6, label: 'Executive Report', tab: 'reports' },
              ].map((flow) => {
                const isActive = activeModuleTab === flow.tab;
                return (
                  <button
                    key={flow.step}
                    onClick={() => {
                      setActiveModuleTab(flow.tab as any);
                      document.getElementById('insightdesk-root')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`flex flex-col p-2.5 rounded-lg border text-left transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-art-accent/15 border-art-accent text-white shadow-xs'
                        : 'bg-art-panel/40 border-art-border/80 text-art-muted hover:border-art-muted hover:text-art-text'
                    }`}
                  >
                    <span className={`text-[9px] font-mono font-bold mb-1 uppercase tracking-wider transition-colors ${
                      isActive ? 'text-art-accent' : 'text-art-muted/70'
                    }`}>
                      Step 0{flow.step}
                    </span>
                    <span className="text-[11px] font-medium leading-tight truncate">{flow.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

      </main>

      {/* Persistent floating tour controller bar */}
      {tourStep !== null && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-3xl px-4 animate-fade-in">
          <div className="bg-art-panel border-2 border-art-accent rounded-2xl p-4 shadow-2xl flex flex-col md:flex-row gap-4 items-center justify-between text-art-text backdrop-blur-md bg-opacity-95">
            <div className="flex items-start gap-3 flex-1">
              <div className="w-9 h-9 rounded-xl bg-art-accent text-art-bg flex items-center justify-center shrink-0 font-bold font-mono">
                0{tourStep}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-display italic text-white text-sm font-semibold tracking-tight truncate">
                    Tour: {TOUR_STEPS[tourStep - 1].title}
                  </h4>
                  <span className="bg-art-accent/15 border border-art-accent/30 text-art-accent text-[9px] font-bold px-1.5 py-0.5 rounded-md uppercase tracking-widest font-mono shrink-0">
                    STEP {tourStep} OF 6
                  </span>
                </div>
                <p className="text-art-muted text-[11px] leading-relaxed mt-0.5">
                  {TOUR_STEPS[tourStep - 1].desc}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 shrink-0 w-full md:w-auto justify-end border-t md:border-t-0 border-art-border/60 pt-3 md:pt-0">
              <button
                onClick={() => {
                  const prev = tourStep > 1 ? tourStep - 1 : null;
                  if (prev) {
                    setTourStep(prev);
                    setActiveModuleTab(TOUR_STEPS[prev - 1].tab as any);
                    document.getElementById('insightdesk-root')?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    setTourStep(null);
                  }
                }}
                className="px-3 py-1.5 rounded-lg border border-art-border hover:bg-art-dark text-[11px] font-mono transition-all uppercase tracking-wider cursor-pointer text-art-muted hover:text-white"
              >
                {tourStep === 1 ? 'End' : 'Back'}
              </button>
              <button
                onClick={() => {
                  if (tourStep < 6) {
                    const next = tourStep + 1;
                    setTourStep(next);
                    setActiveModuleTab(TOUR_STEPS[next - 1].tab as any);
                    document.getElementById('insightdesk-root')?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    setTourStep(null);
                  }
                }}
                className="px-4 py-1.5 rounded-lg bg-art-accent text-art-bg hover:bg-opacity-90 font-mono font-bold text-[11px] transition-all uppercase tracking-wider cursor-pointer"
              >
                {tourStep === 6 ? 'Finish' : 'Next Step ▶'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Platform Footer */}
      <footer className="bg-art-dark border-t border-art-border py-6 mt-12 text-center text-xs text-art-muted font-medium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <span>InsightDesk &copy; 2026 | Portfolio Candidate Presentation Build</span>
          <div className="flex items-center justify-center gap-4 text-art-muted uppercase text-[9px] tracking-wider font-mono">
            <span>Power BI &bull; Python &bull; MySQL &bull; Executive Presenter</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
