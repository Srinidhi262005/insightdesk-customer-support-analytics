import React from 'react';
import { 
  Milestone, 
  CheckCircle2, 
  Clock, 
  ArrowRight,
  Database,
  Code,
  LineChart,
  FileText,
  Smartphone,
  Server
} from 'lucide-react';

interface SprintStage {
  number: number;
  title: string;
  status: 'Completed' | 'In Progress' | 'Upcoming';
  percentage: number;
  description: string;
  deliverables: string[];
  icon: React.ReactNode;
}

export default function DevelopmentJourney() {
  const sprints: SprintStage[] = [
    {
      number: 1,
      title: 'Business Requirements & Scenario Formulation',
      status: 'Completed',
      percentage: 100,
      icon: <FileText className="w-4 h-4" />,
      description: 'Identified core customer support pain points for national telecom carrier (broadband outages, billing errors, VIP contract penalties) and formulated quantitative KPIs (CSAT, SLA breach rates).',
      deliverables: ['Problem statement definitions', 'SLA threshold maps', 'Headcount availability rules']
    },
    {
      number: 2,
      title: '3NF Relational Database Design',
      status: 'Completed',
      percentage: 100,
      icon: <Database className="w-4 h-4" />,
      description: 'Engineered a highly normalized 3NF relational layout containing a central fact table joined with dimension catalogs to prevent update and deletion anomalies.',
      deliverables: ['Entity Relationship Diagram (ERD)', 'Primary / Foreign Key schema indexes', 'SQL DDL declarations']
    },
    {
      number: 3,
      title: 'Dataset Formulation & Ingest Rules',
      status: 'Completed',
      percentage: 100,
      icon: <Server className="w-4 h-4" />,
      description: 'Defined multi-threaded generation profiles producing 12,000+ support records, embedding specific regional, priority, and temporal correlations to mimic real telecom operational trends.',
      deliverables: ['Dirty data profiling parameters', 'Time-of-day traffic distributions', 'CSAT score calculations']
    },
    {
      number: 4,
      title: 'Python Data Preprocessing & Feature Extraction',
      status: 'Completed',
      percentage: 100,
      icon: <Code className="w-4 h-4" />,
      description: 'Engineered a Python processing pipeline using Pandas and NumPy to clean negative resolution times, impute age demographic outliers, and extract critical fields like `is_sla_breached`.',
      deliverables: ['Preprocessed clean CSV dataset', 'Feature engineering flags', 'Imputation rulesets']
    },
    {
      number: 5,
      title: 'MySQL Relational Database Setup',
      status: 'Completed',
      percentage: 100,
      icon: <Database className="w-4 h-4" />,
      description: 'Implemented the local and cloud PostgreSQL database instances, loaded the dimensional model tables, and verified referential Integrity constraints.',
      deliverables: ['Bulk load transactional blocks', 'Referential constraint audits', 'Indexed query speed testing']
    },
    {
      number: 6,
      title: 'Exploratory SQL Business Analysis',
      status: 'Completed',
      percentage: 100,
      icon: <LineChart className="w-4 h-4" />,
      description: 'Authored multi-table JOIN aggregates, window ranking leaderboards, and SLA breaches analysis queries to diagnose core operational bottlenecks in the Southern region.',
      deliverables: ['Agent CSAT leaderboards', 'High-Risk SLA breach filters', 'Product category distributions']
    },
    {
      number: 7,
      title: 'Power BI Dashboard Implementation',
      status: 'Completed',
      percentage: 100,
      icon: <Smartphone className="w-4 h-4" />,
      description: 'Designed a highly interactive executive-level operational dashboard featuring Monthly Trends, Regional SLA breakdowns, and Support Channel Radar CSAT charts.',
      deliverables: ['Interactive visual layouts', 'Workforce capacity graphs', 'Executive overview widgets']
    },
    {
      number: 8,
      title: 'Executive Briefing & Interview Preparation',
      status: 'Completed',
      percentage: 100,
      icon: <FileText className="w-4 h-4" />,
      description: 'Compiled a comprehensive B2B operational review slide deck, detailed markdown reports, and technical interview guides answering recruiter-focused schema questions.',
      deliverables: ['Interactive slide deck viewer', 'Executive business reports', 'Technical Q&A guides']
    }
  ];

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <span className="font-mono text-[10px] font-bold text-art-accent uppercase tracking-widest bg-art-accent/10 border border-art-accent/25 px-2.5 py-1 rounded-full">
          Project Roadmap
        </span>
        <h1 className="font-display text-3xl font-bold italic text-white mt-1.5">
          The Development Journey
        </h1>
        <p className="text-xs text-art-muted max-w-2xl mt-1">
          Chronological progress log showing the full lifecycle of the InsightDesk project, tracing our trajectory from operational business discovery to final executive briefing systems.
        </p>
      </div>

      {/* Timeline List */}
      <div className="relative border-l-2 border-art-border pl-6 ml-4 space-y-8 py-2">
        {sprints.map((sprint) => (
          <div key={sprint.number} className="relative group">
            {/* Timeline icon node */}
            <div className={`absolute -left-[35px] w-6 h-6 rounded-full flex items-center justify-center border transition-all ${
              sprint.status === 'Completed'
                ? 'bg-art-accent/15 border-art-accent text-art-accent'
                : 'bg-art-dark border-art-border text-art-muted'
            }`}>
              {sprint.status === 'Completed' ? (
                <CheckCircle2 className="w-3.5 h-3.5" />
              ) : (
                <Clock className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              )}
            </div>

            {/* Stage Card */}
            <div className="bg-art-panel border border-art-border group-hover:border-art-accent/30 rounded-2xl p-5 shadow-xl transition-all duration-300 max-w-4xl relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-art-border pb-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-art-dark border border-art-border flex items-center justify-center text-art-accent">
                    {sprint.icon}
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-art-accent font-bold uppercase block">
                      Sprint Stage 0{sprint.number}
                    </span>
                    <h3 className="font-display italic font-bold text-sm text-white mt-0.5">
                      {sprint.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 font-mono text-[10px]">
                  <span className="text-art-muted">Progress:</span>
                  <span className="text-art-accent font-bold">{sprint.percentage}%</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                <div className="md:col-span-8">
                  <p className="text-xs text-art-muted leading-relaxed">
                    {sprint.description}
                  </p>
                </div>

                <div className="md:col-span-4 bg-art-dark border border-art-border/80 rounded-xl p-3.5 space-y-2">
                  <h5 className="font-display font-semibold text-[10px] text-white uppercase tracking-wider">
                    Core Deliverables
                  </h5>
                  <ul className="space-y-1">
                    {sprint.deliverables.map((d, i) => (
                      <li key={i} className="text-[10px] text-art-muted leading-relaxed flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-art-accent shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
