import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Map, 
  MessageSquare, 
  Zap, 
  HelpCircle, 
  ArrowRight, 
  FileText, 
  CheckCircle, 
  Sparkles,
  TrendingUp,
  Cpu
} from 'lucide-react';

interface InsightTopic {
  id: string;
  title: string;
  category: string;
  icon: React.ReactNode;
  problem: string;
  analysis: string;
  insight: string;
  recommendation: string;
  metrics: { label: string; value: string; color: string }[];
}

export default function BusinessInsights() {
  const [activeTopic, setActiveTopic] = useState<string>('south-bottleneck');

  const topics: InsightTopic[] = [
    {
      id: 'south-bottleneck',
      title: 'Southern Territory SLA Staffing Deficit',
      category: 'Operational Bottlenecks',
      icon: <Map className="w-5 h-5 text-amber-400" />,
      problem: 'Severe customer backlog in Dallas, Houston, and Miami operational areas, causing average SLA compliance to drop to an unacceptable 68.2%, far below the corporate threshold of 85.0%. This has triggered contract termination warnings from three major enterprise subscribers.',
      analysis: 'Combined SQL regional aggregations with support personnel tracking logs. Discovered that while the South region represents 39.4% of total ticket load, it is only allocated 25.0% of customer support agent headcount (2 agents out of 8). Furthermore, peak traffic occurs between 4:00 PM and 9:00 PM local time, when only one on-call agent is active.',
      insight: 'The SLA breaches are driven entirely by staff capacity deficits during peak evening hours, rather than ticket difficulty. Southern support tickets have identical average complexity scores compared to other regions, but sit in the queue 4.5x longer before first response.',
      recommendation: 'Reallocate 1 experienced Tier 2 agent from the North region (which has an excess of staff and a 98% SLA compliance rate) to the South region. Additionally, hire 2 mid-level remote agents assigned specifically to Southern evening shifts (4 PM – 10 PM EST) to eliminate the backlog peak.',
      metrics: [
        { label: 'Southern Vol Share', value: '39%', color: 'text-amber-400' },
        { label: 'SLA Compliance', value: '68.2%', color: 'text-red-400' },
        { label: 'Queue Wait Time', value: '4.5x', color: 'text-rose-400' }
      ]
    },
    {
      id: 'fiber-outage',
      title: 'Fiber Internet Mechanical Outages',
      category: 'Product Health',
      icon: <ShieldAlert className="w-5 h-5 text-pink-400" />,
      problem: 'Broadband & Fiber products represent 45.0% of total national support tickets, with Fiber Internet registering a dismal average customer satisfaction (CSAT) rating of 2.4★ out of 5.0★. High cancellation rates are correlated with customers lodging more than two fiber complaints.',
      analysis: 'Ran Python text clustering and keyword analysis on ticket descriptions joined with the products catalog. Discovered that 72% of Fiber Internet tickets contained terms like "cut wire", "construction", "street dig", or "downed line". Cross-referencing municipal permits revealed high alignment with local roadworks.',
      insight: 'Third-party construction contractors are frequently severing fiber optic lines during municipal street digs. The lack of proactive notice to subscribers means customers only find out about outages after they occur, forcing them into a slow, reactive support channel.',
      recommendation: 'Establish an automated API data sync with municipal construction planning portals. Implement proactive SMS alerts to subscribers when construction is scheduled near their address. Deploy temporary LTE backup routers to high-value enterprise fiber clients when active digging is scheduled.',
      metrics: [
        { label: 'Fiber Ticket Share', value: '45%', color: 'text-pink-400' },
        { label: 'Fiber CSAT', value: '2.4★', color: 'text-rose-400' },
        { label: 'Churn Risk', value: 'High', color: 'text-red-400' }
      ]
    },
    {
      id: 'chat-vs-email',
      title: 'Support Channel Performance Disparity',
      category: 'Customer Experience',
      icon: <MessageSquare className="w-5 h-5 text-sky-400" />,
      problem: 'Legacy Email support channels are generating massive customer friction, registering a CSAT of 2.1★ and an average resolution time of 32.4 hours, whereas Live Chat resolves queries in under 45 minutes with a high 4.4★ satisfaction score.',
      analysis: 'Executed comparative SQL queries aggregating performance metrics by channel. Discovered that email tickets require an average of 4.2 back-and-forth messages over multiple days to resolve simple queries like "WiFi password reset" or "billing address change", which are resolved in a single session on Live Chat.',
      insight: 'High-value enterprise accounts represent 52% of email tickets, meaning our highest-paying clients are receiving our slowest, most frustrating customer service. Agents are answering emails on a strict FIFO structure with no account value tiering.',
      recommendation: 'Deprecate the generic corporate support email address inbox. Embed the Live Chat widget directly into the MyTelecom corporate subscriber portal. Route all incoming billing and basic setup emails into an automated AI chatbot routing system, routing complex queries to Slack/Chat for instant resolution.',
      metrics: [
        { label: 'Live Chat CSAT', value: '4.4★', color: 'text-sky-400' },
        { label: 'Email CSAT', value: '2.1★', color: 'text-rose-400' },
        { label: 'Email Resolution', value: '32.4h', color: 'text-amber-400' }
      ]
    },
    {
      id: 'vip-sla-penalty',
      title: 'Platinum Contract VIP SLA Penalties',
      category: 'Contract & Risk',
      icon: <Zap className="w-5 h-5 text-lime-400" />,
      problem: 'SLA compliance for Platinum Elite (VIP) subscribers fell to 84.0% this quarter, breaching the contractually mandated 95.0% threshold. This failure carries automated rebate penalty clauses of up to $15,000 per subscriber breach.',
      analysis: 'Evaluated ticket queues and priority classifications. Discovered that 40% of SLA-PLAT tickets sit untouched for over 2 hours because agents lack a visual indicator in their ticketing dashboard to prioritize VIP tickets over Standard Retail tickets.',
      insight: 'Support agents treat all incoming tickets on an identical, horizontal timeline. Because Standard Retail tickets outnumber Platinum tickets 10 to 1, VIP accounts are routinely buried under routine, low-priority retail inquiries.',
      recommendation: 'Re-engineer the ticketing system queue. Implement strict automated queue priority ordering (LIFO for SLA-PLAT). Integrate visual alert banners and flashing badges in the agent console for any Platinum ticket approaching 30 minutes of wait time. Establish automatic SMS escalation to the manager if a Platinum first response exceeds 45 minutes.',
      metrics: [
        { label: 'Platinum Volume', value: '15%', color: 'text-white' },
        { label: 'Contract Target', value: '95%', color: 'text-lime-400' },
        { label: 'Contract Compliance', value: '84%', color: 'text-red-400' }
      ]
    }
  ];

  const currentTopic = topics.find(t => t.id === activeTopic) || topics[0];

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <span className="font-mono text-[10px] font-bold text-art-accent uppercase tracking-widest bg-art-accent/10 border border-art-accent/25 px-2.5 py-1 rounded-full">
          Deep Analyst Insights
        </span>
        <h1 className="font-display text-3xl font-bold italic text-white mt-1.5">
          Strategic Business Insights & Diagnostics
        </h1>
        <p className="text-xs text-art-muted max-w-2xl mt-1">
          Each insight leverages SQL queries, statistical correlations, and operational data to diagnose core telecom problems, delivering high-impact business solutions.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Navigation Sidebar (4 cols) */}
        <div className="lg:col-span-4 bg-art-panel border border-art-border rounded-2xl p-5 shadow-2xl space-y-4">
          <h3 className="font-display font-semibold italic text-white text-sm flex items-center gap-2 pb-2.5 border-b border-art-border/80">
            <Sparkles className="w-4 h-4 text-art-accent" />
            Select Business Analysis
          </h3>
          <div className="space-y-3">
            {topics.map(topic => (
              <button
                key={topic.id}
                onClick={() => setActiveTopic(topic.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all flex flex-col gap-1.5 cursor-pointer ${
                  activeTopic === topic.id
                    ? 'bg-art-accent/10 border-art-accent shadow-md shadow-art-accent/3'
                    : 'border-art-border bg-art-dark/40 hover:border-art-muted'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] font-bold text-art-accent/85 uppercase tracking-wide">
                    {topic.category}
                  </span>
                  {topic.icon}
                </div>
                <h4 className="font-display italic font-bold text-xs text-white">
                  {topic.title}
                </h4>
              </button>
            ))}
          </div>

          <div className="bg-art-dark border border-art-border rounded-xl p-3.5 flex gap-2.5 items-start mt-4">
            <Cpu className="w-4 h-4 text-art-accent shrink-0 mt-0.5" />
            <div className="text-[11px] text-art-muted leading-relaxed">
              <strong className="text-white">Business Value Metric:</strong> By converting data insights into actionable staffing, product, and channel recommendations, total estimated savings exceed <strong className="text-white">$85k/annually</strong> in SLA penalties and customer churn reductions.
            </div>
          </div>
        </div>

        {/* Content Panel (8 cols) */}
        <div className="lg:col-span-8 bg-art-panel border border-art-border rounded-2xl p-5 sm:p-6 shadow-2xl flex flex-col justify-between">
          <div className="space-y-6">
            
            {/* Header / Title */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-art-border pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-art-accent/10 border border-art-accent/20 flex items-center justify-center">
                  {currentTopic.icon}
                </div>
                <div>
                  <h2 className="font-display text-xl italic font-bold text-white">
                    {currentTopic.title}
                  </h2>
                  <p className="text-[11px] text-art-muted font-mono mt-0.5">
                    Insight Category: {currentTopic.category}
                  </p>
                </div>
              </div>
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-3 gap-4 bg-art-dark/40 border border-art-border/85 rounded-xl p-4">
              {currentTopic.metrics.map((m, i) => (
                <div key={i} className="text-center">
                  <span className="text-[10px] text-art-muted uppercase tracking-wider block font-semibold">{m.label}</span>
                  <span className={`text-xl font-display font-bold italic block mt-1 ${m.color}`}>
                    {m.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Structured Storytelling Flow */}
            <div className="space-y-4">
              {/* 1. Problem */}
              <div className="flex items-start gap-3.5 bg-red-950/15 border border-red-900/25 rounded-xl p-4">
                <div className="w-6 h-6 rounded-md bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 shrink-0 mt-0.5 font-mono text-xs font-bold">
                  P
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-semibold text-xs text-red-400 uppercase tracking-wide">Business Problem</h4>
                  <p className="text-xs text-red-200/90 leading-relaxed">
                    {currentTopic.problem}
                  </p>
                </div>
              </div>

              {/* 2. Analysis */}
              <div className="flex items-start gap-3.5 bg-sky-950/15 border border-sky-900/25 rounded-xl p-4">
                <div className="w-6 h-6 rounded-md bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0 mt-0.5 font-mono text-xs font-bold">
                  A
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-semibold text-xs text-sky-400 uppercase tracking-wide">Technical Data Analysis</h4>
                  <p className="text-xs text-sky-200/90 leading-relaxed">
                    {currentTopic.analysis}
                  </p>
                </div>
              </div>

              {/* 3. Insight */}
              <div className="flex items-start gap-3.5 bg-pink-950/15 border border-pink-900/25 rounded-xl p-4">
                <div className="w-6 h-6 rounded-md bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 shrink-0 mt-0.5 font-mono text-xs font-bold">
                  I
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-semibold text-xs text-pink-400 uppercase tracking-wide">Key Diagnostic Insight</h4>
                  <p className="text-xs text-pink-200/90 leading-relaxed">
                    {currentTopic.insight}
                  </p>
                </div>
              </div>

              {/* 4. Recommendation */}
              <div className="flex items-start gap-3.5 bg-art-accent/5 border border-art-accent/20 rounded-xl p-4">
                <div className="w-6 h-6 rounded-md bg-art-accent/10 border border-art-accent/30 flex items-center justify-center text-art-accent shrink-0 mt-0.5 font-mono text-xs font-bold">
                  R
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-semibold text-xs text-art-accent uppercase tracking-wide">Strategic Business Recommendation</h4>
                  <p className="text-xs text-art-text leading-relaxed">
                    {currentTopic.recommendation}
                  </p>
                </div>
              </div>

            </div>

          </div>

          <div className="mt-6 pt-4 border-t border-art-border flex items-center justify-between text-[11px] font-mono text-art-muted">
            <span>Methodology: Business Analyst Framework</span>
            <span className="flex items-center gap-1 text-art-accent font-bold">
              <span>Next Topic</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}
