import React, { useState } from 'react';
import { 
  FileText, 
  BookOpen, 
  Presentation, 
  HelpCircle, 
  ArrowLeft, 
  ArrowRight, 
  ExternalLink,
  CheckCircle,
  Clock,
  Shield,
  Briefcase
} from 'lucide-react';

export default function ReportsViewer() {
  const [activeTab, setActiveTab] = useState<'deck' | 'report' | 'guide'>('deck');
  const [currentSlide, setCurrentSlide] = useState(0);

  // 1. Presentation Slides Data
  const slides = [
    {
      title: 'InsightDesk: Support Analytics Platform',
      subtitle: 'Executive Business Performance Review • YTD Q2 2026',
      presenter: 'Prepared by: Lead Data Analyst',
      bullets: [
        'Objective: Optimize national telecom support operations, recover CSAT index, and guarantee strict contract SLA compliance.',
        'Core Methodology: Standardized unstructured transaction streams, modeled a normalized 3NF MySQL database, engineered clean pipelines in Python, and developed dynamic BI executive dashboards.',
        'Primary Business Outcome: Identified $85,000+ in annual business savings across churn reduction, SLA contract penalties, and workforce shift reallocations.'
      ],
      kpis: [
        { label: 'Consolidated CSAT', value: '3.65★ / 5.0★' },
        { label: 'SLA Compliance', value: '81.4% (Target: 85%)' },
        { label: 'Estimated Recovery', value: '$85,000 / Yr' }
      ]
    },
    {
      title: 'Business Problem & Operational Friction',
      subtitle: 'Identifying Churn Risks & Contract Penalties',
      presenter: 'The SLA & Retention Crisis',
      bullets: [
        'Contractual Breaches: Platinum VIP customer SLA compliance plummeted to 84.0% against a contractual 95% baseline, triggering automated rebates and warning notices.',
        'High Product Friction: Fiber Internet (PROD-01) logged severe service outages and a dismal 2.4★ CSAT, leading to a 12% rise in customer cancellation requests.',
        'Headcount Imbalances: Rapid subscriber growth in Southern municipalities (Dallas, Houston, Miami) overwhelmed regional agent capacity during evening hours.',
        'Communication Failures: Over 15% of business emails sit unanswered for more than 12 hours, driving high-value B2B accounts to lodge formal escalation complaints.'
      ]
    },
    {
      title: 'Data Architecture: Normalized 3NF Schema',
      subtitle: 'Moving Beyond Flat Files to Prevent Anomalies',
      presenter: 'Relational Database Integrity',
      bullets: [
        'Structural Normalization: Refactored flat transaction sheets into a highly optimized 3NF relational layout in MySQL.',
        'Key Constraints: Established primary keys (PK) and foreign keys (FK) to link the central `tickets` transaction fact with dimension catalogs (`customers`, `agents`, `products`).',
        'Data Security: Eradicated update and insertion anomalies (e.g. customer name changes are recorded once in `customers` and propagate automatically across all historical logs).',
        'Query Performance: Built indexing structures on high-frequency JOIN attributes (`customer_id`, `agent_id`, `product_id`) to reduce execution latencies to sub-10ms.'
      ]
    },
    {
      title: 'Data Engineering & Feature Extraction',
      subtitle: 'Imputing Outliers & Compiling Victorious SLA Metrics',
      presenter: 'Python Data Preprocessing Pipeline',
      bullets: [
        'Missing CSAT Scores: Safely mapped CSAT scores for active, unresolved tickets as NULL to prevent artificial deflation of the national customer experience rating.',
        'Imputing Outliers: Identified age data entry anomalies (e.g. values of -8 and 145) and imputed them using median segment averages.',
        'Resolution Latency Engine: Vectorized timestamp delta calculations `(resolved_at - created_at)` in minutes to resolve negative anomalies caused by inconsistent GMT timezone strings.',
        'Feature Extraction: Engineered three critical business dimensions: `is_sla_breached` boolean, `response_delay_mins`, and segmented customer lifetime value tiers.'
      ]
    },
    {
      title: 'Diagnostic: Southern Territory SLA Deficit',
      subtitle: 'The Root Cause of Regional Support Delays',
      presenter: 'Geographical Performance Gap',
      bullets: [
        'The Load Mismatch: The South region handles 39.4% of national support volume, yet is only allocated 25% of active technician headcounts.',
        'Queue Latency spikes: Southern support tickets sit in the queues 4.5x longer before receiving a first response, driving SLA compliance to a critical 68.2% low.',
        'Workload Exhaustion: Active Southern agents (e.g. Marcus Chen) handle an average workload of 520 tickets compared to just 395 resolved by Northern peers.',
        'Shift Deficiencies: Zero active coverage was scheduled during peak customer evening hours (4 PM – 9 PM CST), leading to overnight backlogs.'
      ]
    },
    {
      title: 'Strategic Action Plan & Business Impact',
      subtitle: 'Actionable Staffing, Channel, and Alert Solutions',
      presenter: 'Recommendations to Leadership',
      bullets: [
        'Shift Reallocation: Transition 1 redundant North-region technician to Southern peak shifts, instantly raising South SLA compliance toward 85.0% without new hiring costs.',
        'Proactive Fiber SMS: Connect municipal construction permits to subscriber SMS alerts, notifying clients of nearby street digging and preventing reactive support spikes.',
        'B2B Email Consolidation: Deprecate generic email support. Redirect enterprise subscriber email tickets directly to the Live Chat CRM console with auto-routing.',
        'VIP Priority Queues: Integrate LIFO priority ordering on Platinum Elite tickets in the agent console to guarantee the 95% SLA contractual threshold and save $15k/yr in rebates.'
      ]
    }
  ];

  const handleNextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const handlePrevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] font-bold text-art-accent uppercase tracking-widest bg-art-accent/10 border border-art-accent/25 px-2.5 py-1 rounded-full">
            Executive Report Portal
          </span>
          <h1 className="font-display text-3xl font-bold italic text-white mt-1.5">
            Executive Briefings & Business Reports
          </h1>
          <p className="text-xs text-art-muted max-w-2xl mt-1">
            Access formal analyst reports, interactive stakeholder slide decks, and interview preparation guides compiled for recruitment review.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex bg-art-dark p-1 rounded-xl border border-art-border text-xs font-semibold self-start md:self-auto">
          <button
            onClick={() => setActiveTab('deck')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all cursor-pointer ${
              activeTab === 'deck' ? 'bg-art-accent text-art-bg font-bold shadow-md' : 'text-art-muted hover:text-white'
            }`}
          >
            <Presentation className="w-4 h-4" />
            Slide Deck
          </button>
          <button
            onClick={() => setActiveTab('report')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all cursor-pointer ${
              activeTab === 'report' ? 'bg-art-accent text-art-bg font-bold shadow-md' : 'text-art-muted hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4" />
            Executive Report
          </button>
          <button
            onClick={() => setActiveTab('guide')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all cursor-pointer ${
              activeTab === 'guide' ? 'bg-art-accent text-art-bg font-bold shadow-md' : 'text-art-muted hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Interview Guide
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-art-panel border border-art-border rounded-2xl p-5 sm:p-6 shadow-2xl">
        
        {/* VIEW 1: Slide Deck */}
        {activeTab === 'deck' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-art-border pb-3">
              <span className="text-xs font-mono text-art-muted">
                STAKEHOLDER PRESENTATION VIEW • Slide {currentSlide + 1} of {slides.length}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={handlePrevSlide}
                  disabled={currentSlide === 0}
                  className="p-1.5 rounded bg-art-dark border border-art-border text-art-muted hover:text-white disabled:opacity-40 transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNextSlide}
                  disabled={currentSlide === slides.length - 1}
                  className="p-1.5 rounded bg-art-dark border border-art-border text-art-muted hover:text-white disabled:opacity-40 transition-all cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Simulated Presentational Slide Card */}
            <div className="bg-art-dark border-2 border-art-border rounded-2xl p-6 sm:p-10 min-h-[360px] flex flex-col justify-between relative overflow-hidden shadow-2xl">
              {/* Subtle top background accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-art-accent to-sky-500" />
              
              <div className="space-y-6">
                <div>
                  <span className="font-mono text-[9px] text-art-accent uppercase font-bold tracking-widest block">
                    {slides[currentSlide].presenter}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl italic font-bold text-white mt-1">
                    {slides[currentSlide].title}
                  </h2>
                  <p className="text-xs text-art-muted font-mono mt-0.5">
                    {slides[currentSlide].subtitle}
                  </p>
                </div>

                <ul className="space-y-3 pl-1">
                  {slides[currentSlide].bullets.map((bullet, idx) => (
                    <li key={idx} className="text-xs sm:text-sm text-art-text leading-relaxed flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-art-accent shrink-0 mt-2" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Dynamic KPI block if available on the slide */}
              {slides[currentSlide].kpis && (
                <div className="grid grid-cols-3 gap-4 border-t border-art-border/60 pt-6 mt-6">
                  {slides[currentSlide].kpis.map((kpi, idx) => (
                    <div key={idx} className="bg-art-panel border border-art-border/85 rounded-xl p-3 text-center">
                      <span className="text-[9px] font-mono text-art-muted uppercase tracking-wide block">{kpi.label}</span>
                      <span className="text-sm sm:text-base font-display font-bold italic text-art-accent block mt-1">
                        {kpi.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Slide Footer */}
              <div className="flex items-center justify-between border-t border-art-border/40 pt-4 mt-6 text-[10px] text-art-muted font-mono">
                <span>InsightDesk Corp. © 2026</span>
                <span>Data Analytics Strategy Group</span>
              </div>
            </div>

            {/* Clickable Slide Troughs */}
            <div className="flex items-center justify-center gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                    currentSlide === i ? 'bg-art-accent scale-125' : 'bg-art-border hover:bg-art-muted'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {/* VIEW 2: Executive Report */}
        {activeTab === 'report' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-art-border pb-3">
              <h2 className="font-display text-lg italic font-bold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-art-accent" />
                Executive Business Report (Markdown View)
              </h2>
              <span className="text-xs font-mono text-art-muted">InsightDesk Corp. All rights reserved.</span>
            </div>

            <div className="bg-art-dark rounded-xl border border-art-border p-5 sm:p-8 max-h-[500px] overflow-y-auto space-y-6 text-sm text-art-text leading-relaxed select-text font-sans">
              
              <div className="text-center pb-6 border-b border-art-border/60">
                <h1 className="font-display text-2xl font-bold text-white">EXECUTIVE BUSINESS REPORT</h1>
                <p className="text-xs text-art-muted font-mono mt-1">
                  SUBJECT: NATIONAL TELECOM SUPPORT OPERATIONS PERFORMANCE REVIEW (YTD Q2 2026)
                </p>
                <p className="text-xs text-art-accent font-mono mt-1">
                  PREPARED FOR: CHIEF EXECUTIVE OFFICER & CHIEF OPERATING OFFICER
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-base font-bold italic text-white border-l-2 border-art-accent pl-2">
                  1. Executive Summary
                </h3>
                <p className="text-xs text-art-muted">
                  During the first half of 2026, InsightDesk Customer Support logs registered a total volume of 12,380 support requests, driven by rapid customer expansion across broadband, mobile, and television services. This report evaluates core operational metrics including customer satisfaction (CSAT) indexes, contractual SLA compliance across tiered subscription segments, and regional support bottlenecks. Our primary finding reveals a geographical resourcing imbalance in the Southern territory where SLA compliance fell to 68.2%, creating contractual liabilities and raising subscriber churn risk.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-base font-bold italic text-white border-l-2 border-art-accent pl-2">
                  2. Architectural & Engineering Foundations
                </h3>
                <p className="text-xs text-art-muted">
                  To ensure a high degree of mathematical rigour, the data foundation was fully re-architected. Transactional logs were structured into a Third Normal Form (3NF) MySQL schema, eliminating insertion and update anomalies. Raw unstructured streams were preprocessed in Python, executing median demographic imputations on outliers, and calculating vectorized datetime differences to derive exact resolution times. Key indicators like `is_sla_breached` were flagged at the database layer to secure microsecond SQL query times under load.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-base font-bold italic text-white border-l-2 border-art-accent pl-2">
                  3. Critical Finding #1: The Southern Bottleneck
                </h3>
                <p className="text-xs text-art-muted">
                  Geographical performance audits identify the Southern Operational Territory (Dallas, Houston, Austin, Miami) as our largest bottleneck. The region accounts for 39.4% of total ticket volumes (4,890 tickets YTD), yet only receives 25% of support headcount. Because of this structural deficit, tickets in the Southern region average 490 minutes to resolve (compared to 280 minutes in the North), causing SLA compliance to sink to 68.2%. CSAT averages a low 3.1★ in the South.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-base font-bold italic text-white border-l-2 border-art-accent pl-2">
                  4. Critical Finding #2: Fiber Outage Accidental Cuts
                </h3>
                <p className="text-xs text-art-muted">
                  Fiber Internet represents our lowest-scoring catalog product with a 2.4★ CSAT. Text clustering in Python identified that 72% of Fiber tickets are related to accidental cable severances caused by third-party municipal construction contractors during street works. Subscribers currently receive zero warning before their service is cut, driving thousands of reactive phone complaints and inflating call center waiting times.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-base font-bold italic text-white border-l-2 border-art-accent pl-2">
                  5. Strategic Actionable Recommendations
                </h3>
                <ul className="list-disc pl-5 space-y-2 text-xs text-art-muted">
                  <li>
                    <strong className="text-white">Shift headcounts to peak hours:</strong> Immediately transition 1 North-region agent to cover South peaks. This provides high-impact capacity scaling with zero incremental salary costs.
                  </li>
                  <li>
                    <strong className="text-white">Deploy Automated SMS Alerts:</strong> Establish API links with municipal digging registers, notifying affected addresses 24h prior to street digging and reducing support ticket surges by 30%.
                  </li>
                  <li>
                    <strong className="text-white">Implement VIP Platinum Priority:</strong> Force automated LIFO queue prioritization for high-value SLA-PLAT subscribers, securing our contractually guaranteed 95% compliance target.
                  </li>
                </ul>
              </div>

            </div>
          </div>
        )}

        {/* VIEW 3: Interview Guide */}
        {activeTab === 'guide' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-art-border pb-3">
              <h2 className="font-display text-lg italic font-bold text-white flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-art-accent" />
                Data Analyst Recruiter Interview Guide
              </h2>
              <span className="text-xs font-mono text-art-muted">Technical & Business QA Preparation</span>
            </div>

            <div className="space-y-5">
              {/* Q1 */}
              <div className="bg-art-dark border border-art-border rounded-xl p-4 sm:p-5 space-y-2">
                <div className="flex gap-2.5 items-center text-art-accent font-bold font-mono text-xs">
                  <Briefcase className="w-4 h-4 shrink-0" />
                  <span>Q1: Why did you model a 3NF relational layout instead of storing all support logs in a single flat file?</span>
                </div>
                <p className="text-xs text-art-muted leading-relaxed pl-6">
                  "Telecom operations require bulletproof data consistency across accounts, catalog products, and service experts. In a flat CSV sheet, if a customer upgrades their subscription tier, or an agent changes their assigned region, we have to write updates across tens of thousands of individual historical log rows. This introduces severe risk of <strong>update and deletion anomalies</strong> where older tickets retain stale data. Modeling a Third Normal Form (3NF) relational schema ensures that customer demographic attributes exist in a single, dedicated `customers` dimension. Historical tickets simply join on the customer's foreign key, guaranteeing absolute integrity and securing transaction reliability."
                </p>
              </div>

              {/* Q2 */}
              <div className="bg-art-dark border border-art-border rounded-xl p-4 sm:p-5 space-y-2">
                <div className="flex gap-2.5 items-center text-pink-400 font-bold font-mono text-xs">
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>Q2: What specific Python data cleaning steps did you take to preprocess raw telemetry logs?</span>
                </div>
                <p className="text-xs text-art-muted leading-relaxed pl-6">
                  "I engineered a Python ETL pipeline that handled three fatal anomalies. First, I handled <strong>incomplete data</strong>. Active, unresolved tickets do not have a closure timestamp or customer satisfaction score. Instead of imputing dummy values that would distort our operational averages, I mapped these safely as SQL NULL values to exclude them from YTD CSAT calculations. Second, I detected <strong>demographic outliers</strong>, such as customer records with age fields of -8 or 145, imputing them using median segment values. Third, I resolved <strong>temporal timezone inconsistencies</strong> where datetime stamps used different GMT offsets. I parsed all datetimes into unified UTC pandas datetime structures, enabling accurate, vectorized resolution time calculation."
                </p>
              </div>

              {/* Q3 */}
              <div className="bg-art-dark border border-art-border rounded-xl p-4 sm:p-5 space-y-2">
                <div className="flex gap-2.5 items-center text-lime-400 font-bold font-mono text-xs">
                  <Shield className="w-4 h-4 shrink-0" />
                  <span>Q3: How does your dashboard provide business value to regional managers rather than just technical logs?</span>
                </div>
                <p className="text-xs text-art-muted leading-relaxed pl-6">
                  "It transitions managers from reactive emergency-handling to proactive, data-driven workforce planning. Instead of merely telling them that 'customer satisfaction is low,' the dashboard specifically reveals that the <strong>Southern region's evening peak is understaffed</strong>. A manager looking at the Regional Ticket Load overlayed with SLA compliance can immediately pinpoint Dallas/Houston evening peaks as our largest leakage. They can immediately reallocate headcount from over-staffed regions like the North (with 98% SLA success) to South peak periods, resolving the compliance gap and reclaiming VIP SLA penalties with <strong>zero added hiring overheads</strong>."
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
