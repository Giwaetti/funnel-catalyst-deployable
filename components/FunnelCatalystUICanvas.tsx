'use client';

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Bell,
  Settings,
  Play,
  Pause,
  CheckCircle2,
  AlertCircle,
  Database,
  Mail,
  MessageSquare,
  LayoutDashboard,
  Users,
  Inbox,
  Wrench,
  FileText,
  Sparkles,
  Filter,
  Send,
  ArrowRight,
  Save,
  ChevronRight,
  Download,
  ShieldCheck,
  Activity,
  Terminal,
  Trash2,
  Lock,
  KeyRound,
  Server,
  Cloud,
  UserCheck,
  Rocket,
  Copy,
} from "lucide-react";

const STORAGE_KEY = "funnel-catalyst-state-v3";

const seedProspects = [
  {
    id: 1,
    name: "Jordan Vale",
    platform: "YouTube",
    handle: "@jordanvale",
    followers: "18.2k",
    niche: "Mindset",
    bio: "Helping people rebuild discipline, clarity, and self-trust.",
    themes: ["discipline", "clarity", "self-mastery"],
    gap: "No email capture or lead magnet",
    linkStatus: "Linktree only",
    score: 88,
    status: "Qualified",
    stage: "Gift Generated",
    lastPost: "2h ago",
    hot: true,
    note: "Recent post mentions burnout and overwhelm.",
    asset: {
      title: "The Daily Reset Framework",
      subtitle: "A 10-minute system to stop mental drift and regain control every day.",
      pages: [
        "Cover: The Daily Reset Framework",
        "Why mental drift steals your momentum",
        "The 3-part reset system",
        "Daily checkpoint template",
        "CTA: Join Jordan's inner circle",
      ],
    },
    outreach: {
      dm: "Just looked through your content. You already have the raw material for a strong freebie, but your current setup isn’t capturing that attention. I mocked up a lead magnet concept based on your recent posts — happy to send it over.",
      email: "Subject: Built a freebie idea from your recent content\n\nHey Jordan,\n\nI’ve been looking through your recent content around discipline and self-mastery. You’ve already got a clear message, but right now there’s a gap between attention and conversion.\n\nI mocked up a lead magnet concept called 'The Daily Reset Framework' based on your recent themes. If you want, I can send over the concept and outline.\n\nBest,\nYou",
      loom: "Hey Jordan, I took your last few posts and mapped them into a simple lead magnet concept that could help you turn attention into email leads. Here’s the idea and why I think it fits your audience...",
    },
    replies: [
      {
        id: 1,
        from: "Jordan Vale",
        text: "Looks interesting. What exactly did you make?",
        intent: "Interested",
        at: "11:42",
      },
    ],
  },
  {
    id: 2,
    name: "Amira Bloom",
    platform: "YouTube",
    handle: "@amirabloom",
    followers: "9.7k",
    niche: "Spiritual Growth",
    bio: "Exploring healing, awareness, and nervous system regulation.",
    themes: ["healing", "awareness", "regulation"],
    gap: "No clear entry offer",
    linkStatus: "Dead website",
    score: 82,
    status: "Qualified",
    stage: "Outreach Ready",
    lastPost: "1d ago",
    hot: false,
    note: "High thematic consistency, weak CTA.",
    asset: {
      title: "The Nervous System Reset Guide",
      subtitle: "5 grounding rituals to restore inner safety and presence.",
      pages: [
        "Cover",
        "The hidden signs of dysregulation",
        "5 grounding rituals",
        "Daily reflection prompts",
        "CTA page",
      ],
    },
    outreach: {
      dm: "Your content is strong, but the current setup doesn’t give viewers a next step. I drafted a freebie idea based on your recent themes that could help you capture leads in a way that fits your voice.",
      email: "Subject: Quick idea to help your content convert better\n\nHey Amira...",
      loom: "I mapped your recent themes into a simple freebie concept that feels native to your audience...",
    },
    replies: [],
  },
  {
    id: 3,
    name: "Leo Mercer",
    platform: "YouTube",
    handle: "@leomercer",
    followers: "24.5k",
    niche: "Business",
    bio: "Helping creators package what they know into offers that sell.",
    themes: ["offers", "positioning", "conversion"],
    gap: "No newsletter",
    linkStatus: "Single sales page",
    score: 75,
    status: "New",
    stage: "Qualified",
    lastPost: "4h ago",
    hot: true,
    note: "Posted about struggling to follow up with leads.",
    asset: {
      title: "The Follow-Up Conversion Map",
      subtitle: "A simple framework to turn warm leads into paying clients.",
      pages: ["Cover", "Why leads stall", "Follow-up map", "Message templates", "CTA"],
    },
    outreach: {
      dm: "Saw your recent post on leads going cold. I sketched a free resource idea from your recent content that could help you capture and warm leads more effectively.",
      email: "Subject: Built a quick lead magnet idea from your content\n\nHey Leo...",
      loom: "You’re already talking about conversion friction. I turned that into an audience-ready freebie concept...",
    },
    replies: [],
  },
];

const seedFeed = [
  {
    id: 1,
    title: "Jordan Vale posted about burnout",
    body: "Matches automation-support angle. Good moment to send a lead magnet + funnel pitch.",
    action: "Generate Message",
    severity: "hot",
  },
  {
    id: 2,
    title: "Amira Bloom link check failed",
    body: "Website returned an invalid page. This strengthens the weak-funnel diagnosis.",
    action: "View Prospect",
    severity: "info",
  },
  {
    id: 3,
    title: "Leo Mercer recent post mentions leads going cold",
    body: "Strong timing signal for follow-up automation and email capture pitch.",
    action: "Add to Hot Leads",
    severity: "hot",
  },
];

const seedSetupSteps = [
  {
    id: "youtube",
    name: "YouTube Data API",
    envKey: "YOUTUBE_API_KEY",
    description: "Used for creator discovery, channel lookup, and video/topic analysis.",
    required: true,
    status: "missing",
    value: "",
  },
  {
    id: "openai",
    name: "OpenAI API Key",
    envKey: "OPENAI_API_KEY",
    description: "Used for dossier writing, outreach generation, and reply drafting.",
    required: true,
    status: "missing",
    value: "",
  },
  {
    id: "supabase-url",
    name: "Supabase Project URL",
    envKey: "NEXT_PUBLIC_SUPABASE_URL",
    description: "Used for database, storage, auth, and real multi-session persistence.",
    required: true,
    status: "missing",
    value: "",
  },
  {
    id: "supabase-anon",
    name: "Supabase Anon Key",
    envKey: "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    description: "Frontend auth and database access for the dashboard.",
    required: true,
    status: "missing",
    value: "",
  },
  {
    id: "brave",
    name: "Brave Search API",
    envKey: "BRAVE_API_KEY",
    description: "Optional web enrichment for website and link-in-bio discovery.",
    required: false,
    status: "optional",
    value: "",
  },
  {
    id: "slack",
    name: "Slack Webhook",
    envKey: "SLACK_WEBHOOK_URL",
    description: "Optional notifications for ready-to-send outreach and hot lead alerts.",
    required: false,
    status: "optional",
    value: "",
  },
  {
    id: "vercel",
    name: "Vercel Project Name",
    envKey: "VERCEL_PROJECT_NAME",
    description: "Used for deployment tracking and environment sync notes.",
    required: false,
    status: "optional",
    value: "",
  },
];

const pipelineColumns = [
  "New",
  "Qualified",
  "Gift Generated",
  "Outreach Ready",
  "Sent",
  "Replied",
  "Won",
  "Lost",
];

const backendModules = [
  {
    name: "Auth",
    status: "ready",
    description: "Email/password admin gate prepared for Supabase Auth.",
    icon: UserCheck,
  },
  {
    name: "Database",
    status: "ready",
    description: "Prospects, logs, settings, and reply threads mapped for Supabase tables.",
    icon: Database,
  },
  {
    name: "API Layer",
    status: "ready",
    description: "Scan, smoke test, credential validation, and export routes shaped for Next.js API handlers.",
    icon: Server,
  },
  {
    name: "Deployment",
    status: "ready",
    description: "Environment variable checklist aligned for Vercel deployment.",
    icon: Cloud,
  },
];

type Prospect = (typeof seedProspects)[number];

type SetupStep = (typeof seedSetupSteps)[number];

type LogEntry = { id: number; module: string; message: string; at: string };

function nowTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function safeLoad() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function StatCard({ title, value, sub, icon: Icon }: { title: string; value: string | number; sub: string; icon: React.ComponentType<{ className?: string }> }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/10 backdrop-blur">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-white/60">{title}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-white">{value}</p>
          <p className="mt-2 text-sm text-white/50">{sub}</p>
        </div>
        <div className="rounded-2xl bg-white/10 p-3">
          <Icon className="h-5 w-5 text-white" />
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ title, right }: { title: string; right?: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      {right}
    </div>
  );
}

function Pill({ children, tone = "default" }: { children: React.ReactNode; tone?: "default" | "hot" | "ok" | "warn" | "info" }) {
  const styles = {
    default: "bg-white/10 text-white/80",
    hot: "bg-rose-500/20 text-rose-200",
    ok: "bg-emerald-500/20 text-emerald-200",
    warn: "bg-amber-500/20 text-amber-200",
    info: "bg-sky-500/20 text-sky-200",
  };
  return <span className={`rounded-full px-2.5 py-1 text-xs ${styles[tone]}`}>{children}</span>;
}

function Sidebar({ current, setCurrent, deploymentProgress }: { current: string; setCurrent: (x: string) => void; deploymentProgress: number }) {
  const items: [string, React.ComponentType<{ className?: string }>][] = [
    ["Dashboard", LayoutDashboard],
    ["Prospects", Users],
    ["Outreach", Mail],
    ["Replies", Inbox],
    ["Pipeline", Database],
    ["Setup", Wrench],
    ["Deploy", Rocket],
    ["Logs", Terminal],
    ["Settings", Settings],
  ];

  return (
    <div className="flex h-full w-72 flex-col border-r border-white/10 bg-[#0a0d18] p-4">
      <div className="mb-6 rounded-3xl border border-white/10 bg-white/5 p-4">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-white p-2 text-black">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm text-white/60">Agent UI</p>
            <h1 className="text-lg font-semibold text-white">Funnel Catalyst</h1>
          </div>
        </div>
      </div>

      <div className="space-y-1">
        {items.map(([label, Icon]) => {
          const active = current === label;
          return (
            <button
              key={label}
              onClick={() => setCurrent(label)}
              className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition ${
                active ? "bg-white text-black" : "text-white/75 hover:bg-white/5"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className="h-4 w-4" />
                <span className="text-sm font-medium">{label}</span>
              </div>
              <ChevronRight className="h-4 w-4 opacity-60" />
            </button>
          );
        })}
      </div>

      <div className="mt-auto rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-4">
        <p className="text-sm text-white/60">Deployment status</p>
        <p className="mt-1 font-medium text-white">{deploymentProgress}% ready</p>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-white" style={{ width: `${deploymentProgress}%` }} />
        </div>
      </div>
    </div>
  );
}

function TopBar({ search, setSearch, live, setLive, onRun, onExport, onReset }: { search: string; setSearch: (x: string) => void; live: boolean; setLive: (x: boolean) => void; onRun: () => void; onExport: () => void; onReset: () => void }) {
  return (
    <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#0f1324]/90 px-6 py-4 backdrop-blur">
      <div className="flex flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
        <Search className="h-4 w-4 text-white/40" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search creators, replies, assets..."
          className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
        />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button onClick={onRun} className="rounded-2xl bg-white px-4 py-3 text-sm font-medium text-black">Run scan</button>
        <button onClick={() => setLive(!live)} className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium ${live ? "bg-emerald-400 text-black" : "bg-white/10 text-white"}`}>
          {live ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {live ? "Agent Live" : "Agent Paused"}
        </button>
        <button onClick={onExport} className="rounded-2xl bg-white/10 p-3 text-white hover:bg-white/15"><Download className="h-4 w-4" /></button>
        <button onClick={onReset} className="rounded-2xl bg-white/10 p-3 text-white hover:bg-white/15"><Trash2 className="h-4 w-4" /></button>
        <button className="rounded-2xl bg-white/10 p-3 text-white hover:bg-white/15"><Bell className="h-4 w-4" /></button>
      </div>
    </div>
  );
}

function AuthGate({ unlocked, setUnlocked }: { unlocked: boolean; setUnlocked: (x: boolean) => void }) {
  const [email, setEmail] = useState("operator@funnelcatalyst.ai");
  const [password, setPassword] = useState("letmein123");

  if (unlocked) return null;

  return (
    <div className="flex h-screen items-center justify-center bg-[#0b0f1d] px-6 text-white">
      <div className="w-full max-w-md rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/30 backdrop-blur">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-2xl bg-white p-3 text-black"><Lock className="h-5 w-5" /></div>
          <div>
            <p className="text-sm text-white/60">Admin access</p>
            <h1 className="text-2xl font-semibold">Funnel Catalyst</h1>
          </div>
        </div>
        <p className="mb-5 text-sm text-white/60">This simulates the Supabase Auth gate for the deployable build. Use the seeded admin credentials below or replace this with your real auth provider after handoff.</p>
        <div className="space-y-4">
          <div>
            <label className="text-sm text-white/60">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-black/20 p-4 outline-none" />
          </div>
          <div>
            <label className="text-sm text-white/60">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-black/20 p-4 outline-none" />
          </div>
          <button onClick={() => setUnlocked(true)} className="w-full rounded-2xl bg-white px-4 py-3 font-medium text-black">Enter admin console</button>
        </div>
      </div>
    </div>
  );
}

function BackendReadiness({ setupSteps }: { setupSteps: SetupStep[] }) {
  const requiredConnected = setupSteps.filter((s) => s.required && s.status === "connected").length;
  const requiredTotal = setupSteps.filter((s) => s.required).length;

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
      {backendModules.map(({ name, status, description, icon: Icon }) => (
        <div key={name} className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-white/10 p-3"><Icon className="h-5 w-5 text-white" /></div>
            <div>
              <p className="font-medium text-white">{name}</p>
              <Pill tone={status === "ready" ? "ok" : "warn"}>{status}</Pill>
            </div>
          </div>
          <p className="mt-4 text-sm text-white/60">{description}</p>
        </div>
      ))}
      <div className="rounded-3xl border border-white/10 bg-white/5 p-5 lg:col-span-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-medium text-white">Required environment coverage</p>
            <p className="mt-1 text-sm text-white/60">{requiredConnected}/{requiredTotal} required services validated</p>
          </div>
          <Pill tone={requiredConnected === requiredTotal ? "ok" : "warn"}>{requiredConnected === requiredTotal ? "ready for API wiring" : "incomplete"}</Pill>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ prospects, feedItems, setupSteps, logs, smokeTest }: { prospects: Prospect[]; feedItems: typeof seedFeed; setupSteps: SetupStep[]; logs: LogEntry[]; smokeTest: { status: string; message: string } }) {
  const qualified = prospects.filter((p) => p.score >= 80).length;
  const ready = prospects.filter((p) => p.stage === "Outreach Ready").length;
  const replied = prospects.filter((p) => p.replies.length > 0).length;
  const hot = prospects.filter((p) => p.hot).length;
  const connected = setupSteps.filter((s) => s.status === "connected").length;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Prospects Found" value={prospects.length} sub="Active opportunities in the workspace" icon={Users} />
        <StatCard title="Qualified" value={qualified} sub="High-scoring monetization leaks detected" icon={CheckCircle2} />
        <StatCard title="Outreach Ready" value={ready} sub="Messages prepared and awaiting approval" icon={Mail} />
        <StatCard title="Replies" value={replied} sub="Threads requiring a response" icon={MessageSquare} />
      </div>
      <BackendReadiness setupSteps={setupSteps} />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 space-y-6">
          <div>
            <SectionTitle title="Today’s Top Opportunities" right={<Pill tone="hot">{hot} hot leads</Pill>} />
            <div className="space-y-4">
              {[...prospects].sort((a, b) => b.score - a.score).slice(0, 3).map((p) => (
                <motion.div key={p.id} className="rounded-3xl border border-white/10 bg-white/5 p-5" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-semibold text-white">{p.name}</h3>
                        <Pill tone={p.hot ? "hot" : "info"}>{p.platform}</Pill>
                        <Pill tone="ok">Score {p.score}</Pill>
                      </div>
                      <p className="mt-2 text-sm text-white/60">{p.bio}</p>
                      <div className="mt-3 flex flex-wrap gap-2">{p.themes.map((t) => <Pill key={t}>{t}</Pill>)}</div>
                    </div>
                    <button className="rounded-2xl bg-white px-4 py-2 text-sm font-medium text-black">Open</button>
                  </div>
                  <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
                    <div className="rounded-2xl bg-black/20 p-3"><p className="text-xs text-white/50">Gap</p><p className="mt-1 text-sm text-white">{p.gap}</p></div>
                    <div className="rounded-2xl bg-black/20 p-3"><p className="text-xs text-white/50">Asset</p><p className="mt-1 text-sm text-white">{p.asset.title}</p></div>
                    <div className="rounded-2xl bg-black/20 p-3"><p className="text-xs text-white/50">Timing signal</p><p className="mt-1 text-sm text-white">{p.note}</p></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5"><div className="flex items-center gap-3 text-white"><ShieldCheck className="h-5 w-5" /><h3 className="font-medium">Connections</h3></div><p className="mt-3 text-3xl font-semibold text-white">{connected}/{setupSteps.length}</p><p className="mt-2 text-sm text-white/50">Validated services</p></div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5"><div className="flex items-center gap-3 text-white"><Activity className="h-5 w-5" /><h3 className="font-medium">Smoke test</h3></div><p className="mt-3 text-3xl font-semibold text-white">{smokeTest.status}</p><p className="mt-2 text-sm text-white/50">{smokeTest.message}</p></div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5"><div className="flex items-center gap-3 text-white"><Terminal className="h-5 w-5" /><h3 className="font-medium">Recent logs</h3></div><p className="mt-3 text-3xl font-semibold text-white">{logs.length}</p><p className="mt-2 text-sm text-white/50">Auditable system events</p></div>
          </div>
        </div>
        <div>
          <SectionTitle title="Live Feed" right={<Pill tone="warn">{feedItems.length} items</Pill>} />
          <div className="space-y-3">{feedItems.map((item) => <div key={item.id} className="rounded-3xl border border-white/10 bg-white/5 p-4"><div className="mb-2 flex items-center gap-2"><Pill tone={item.severity === "hot" ? "hot" : "info"}>{item.severity}</Pill></div><h3 className="font-medium text-white">{item.title}</h3><p className="mt-2 text-sm text-white/60">{item.body}</p><button className="mt-4 flex items-center gap-2 rounded-2xl bg-white/10 px-3 py-2 text-sm text-white hover:bg-white/15">{item.action} <ArrowRight className="h-4 w-4" /></button></div>)}</div>
        </div>
      </div>
    </div>
  );
}

function Prospects({ prospects, setProspects, search, addLog }: { prospects: Prospect[]; setProspects: React.Dispatch<React.SetStateAction<Prospect[]>>; search: string; addLog: (module: string, message: string) => void }) {
  const [selected, setSelected] = useState<Prospect | null>(prospects[0] || null);
  const [filter, setFilter] = useState("All");
  useEffect(() => { if (!selected && prospects[0]) setSelected(prospects[0]); }, [prospects, selected]);
  const filtered = useMemo(() => prospects.filter((p) => {
    const matchesSearch = [p.name, p.handle, p.niche, p.gap, p.asset.title].join(" ").toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" ? true : p.stage === filter || p.status === filter;
    return matchesSearch && matchesFilter;
  }), [prospects, search, filter]);
  const updateSelected = (field: keyof Prospect, value: Prospect[keyof Prospect]) => { if (!selected) return; setProspects((prev) => prev.map((p) => (p.id === selected.id ? { ...p, [field]: value } : p))); setSelected((prev) => prev ? ({ ...prev, [field]: value }) : prev); };
  const updateNested = (parent: 'asset' | 'outreach', field: string, value: unknown) => { if (!selected) return; setProspects((prev) => prev.map((p) => p.id === selected.id ? { ...p, [parent]: { ...(p as any)[parent], [field]: value } } : p)); setSelected((prev) => prev ? ({ ...prev, [parent]: { ...(prev as any)[parent], [field]: value } } as Prospect) : prev); };
  return <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.15fr_1.35fr]"><div className="rounded-3xl border border-white/10 bg-white/5 p-4"><SectionTitle title="Prospects" right={<div className="flex items-center gap-2"><Filter className="h-4 w-4 text-white/50" /><select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-sm text-white outline-none"><option className="bg-slate-900">All</option><option className="bg-slate-900">Qualified</option><option className="bg-slate-900">Gift Generated</option><option className="bg-slate-900">Outreach Ready</option><option className="bg-slate-900">New</option></select></div>} /><div className="space-y-3">{filtered.map((p) => <button key={p.id} onClick={() => setSelected(p)} className={`w-full rounded-2xl border p-4 text-left transition ${selected?.id === p.id ? "border-white bg-white text-black" : "border-white/10 bg-black/20 text-white hover:bg-white/5"}`}><div className="flex items-center justify-between gap-3"><div><div className="flex items-center gap-2"><h3 className="font-medium">{p.name}</h3><span className={`rounded-full px-2 py-1 text-xs ${selected?.id === p.id ? "bg-black/10" : "bg-white/10"}`}>{p.platform}</span></div><p className={`mt-1 text-sm ${selected?.id === p.id ? "text-black/70" : "text-white/60"}`}>{p.handle} · {p.followers}</p></div><div className="text-right"><p className="text-sm font-semibold">{p.score}</p><p className={`text-xs ${selected?.id === p.id ? "text-black/60" : "text-white/50"}`}>{p.stage}</p></div></div></button>)}</div></div>{selected && <div className="rounded-3xl border border-white/10 bg-white/5 p-5"><div className="flex flex-wrap items-start justify-between gap-4"><div><div className="flex flex-wrap items-center gap-2"><h2 className="text-2xl font-semibold text-white">{selected.name}</h2><Pill tone={selected.hot ? "hot" : "info"}>{selected.platform}</Pill><Pill tone="ok">Score {selected.score}</Pill></div><p className="mt-2 text-sm text-white/60">{selected.handle} · {selected.followers} · {selected.niche}</p></div><div className="flex gap-2"><button onClick={() => addLog("prospects", `Regenerated asset prompt for ${selected.name}`)} className="rounded-2xl bg-white px-4 py-2 text-sm font-medium text-black">Regenerate</button><button className="rounded-2xl bg-white/10 px-4 py-2 text-sm text-white">Archive</button></div></div><div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2"><div className="rounded-2xl bg-black/20 p-4"><p className="text-xs text-white/50">Bio</p><textarea value={selected.bio} onChange={(e) => updateSelected("bio", e.target.value)} className="mt-2 min-h-[92px] w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none" /></div><div className="rounded-2xl bg-black/20 p-4"><p className="text-xs text-white/50">Monetization gap</p><textarea value={selected.gap} onChange={(e) => updateSelected("gap", e.target.value)} className="mt-2 min-h-[92px] w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none" /></div></div><div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2"><div className="rounded-2xl bg-black/20 p-4"><p className="text-xs text-white/50">Generated gift title</p><input value={selected.asset.title} onChange={(e) => updateNested("asset", "title", e.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none" /><p className="mt-4 text-xs text-white/50">Subtitle</p><textarea value={selected.asset.subtitle} onChange={(e) => updateNested("asset", "subtitle", e.target.value)} className="mt-2 min-h-[86px] w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none" /><p className="mt-4 text-xs text-white/50">Pages</p><div className="mt-2 space-y-2">{selected.asset.pages.map((page, idx) => <input key={idx} value={page} onChange={(e) => { const next = [...selected.asset.pages]; next[idx] = e.target.value; updateNested("asset", "pages", next); }} className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none" />)}</div></div><div className="rounded-2xl bg-black/20 p-4"><p className="text-xs text-white/50">DM draft</p><textarea value={selected.outreach.dm} onChange={(e) => updateNested("outreach", "dm", e.target.value)} className="mt-2 min-h-[120px] w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none" /><p className="mt-4 text-xs text-white/50">Loom script</p><textarea value={selected.outreach.loom} onChange={(e) => updateNested("outreach", "loom", e.target.value)} className="mt-2 min-h-[120px] w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none" /></div></div><div className="mt-6 flex flex-wrap gap-3"><button onClick={() => addLog("prospects", `Saved edits for ${selected.name}`)} className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-medium text-black"><Save className="h-4 w-4" /> Save changes</button><button className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3 text-sm text-white"><FileText className="h-4 w-4" /> Export dossier</button><button onClick={() => { updateSelected("stage", "Outreach Ready"); addLog("prospects", `${selected.name} moved to outreach`); }} className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3 text-sm text-white"><Send className="h-4 w-4" /> Move to outreach</button></div></div>}</div>;
}

function Outreach({ prospects, setProspects, addLog }: { prospects: Prospect[]; setProspects: React.Dispatch<React.SetStateAction<Prospect[]>>; addLog: (module: string, message: string) => void }) {
  const items = prospects.filter((p) => ["Gift Generated", "Outreach Ready", "Sent"].includes(p.stage));
  const [selected, setSelected] = useState<Prospect | null>(items[0] || null);
  useEffect(() => { if (!selected && items[0]) setSelected(items[0]); }, [items, selected]);
  const setStage = (stage: string) => { if (!selected) return; setProspects((prev) => prev.map((p) => (p.id === selected.id ? { ...p, stage } : p))); setSelected((prev) => prev ? ({ ...prev, stage }) : prev); addLog("outreach", `${selected.name} moved to ${stage}`); };
  return <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_1.2fr]"><div className="rounded-3xl border border-white/10 bg-white/5 p-4"><SectionTitle title="Outreach Queue" right={<Pill tone="ok">{items.length} items</Pill>} /><div className="space-y-3">{items.map((item) => <button key={item.id} onClick={() => setSelected(item)} className={`w-full rounded-2xl border p-4 text-left ${selected?.id === item.id ? "border-white bg-white text-black" : "border-white/10 bg-black/20 text-white"}`}><div className="flex items-center justify-between"><div><p className="font-medium">{item.name}</p><p className={`text-sm ${selected?.id === item.id ? "text-black/70" : "text-white/60"}`}>{item.asset.title}</p></div><span className={`rounded-full px-2 py-1 text-xs ${selected?.id === item.id ? "bg-black/10" : "bg-white/10"}`}>{item.stage}</span></div></button>)}</div></div>{selected && <div className="rounded-3xl border border-white/10 bg-white/5 p-5"><SectionTitle title={`Outreach for ${selected.name}`} right={<Pill tone="info">{selected.platform}</Pill>} /><div className="grid grid-cols-1 gap-4 lg:grid-cols-2"><div className="rounded-2xl bg-black/20 p-4"><p className="text-xs text-white/50">Gift asset</p><h3 className="mt-2 text-lg font-semibold text-white">{selected.asset.title}</h3><p className="mt-2 text-sm text-white/60">{selected.asset.subtitle}</p><div className="mt-4 space-y-2">{selected.asset.pages.map((page, idx) => <div key={idx} className="rounded-2xl bg-white/5 p-3 text-sm text-white/80">{page}</div>)}</div></div><div className="rounded-2xl bg-black/20 p-4"><p className="text-xs text-white/50">Direct message</p><textarea value={selected.outreach.dm} onChange={(e) => { setProspects((prev) => prev.map((p) => (p.id === selected.id ? { ...p, outreach: { ...p.outreach, dm: e.target.value } } : p))); setSelected((prev) => prev ? ({ ...prev, outreach: { ...prev.outreach, dm: e.target.value } }) : prev); }} className="mt-2 min-h-[140px] w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none" /><p className="mt-4 text-xs text-white/50">Email draft</p><textarea value={selected.outreach.email} onChange={(e) => { setProspects((prev) => prev.map((p) => (p.id === selected.id ? { ...p, outreach: { ...p.outreach, email: e.target.value } } : p))); setSelected((prev) => prev ? ({ ...prev, outreach: { ...prev.outreach, email: e.target.value } }) : prev); }} className="mt-2 min-h-[160px] w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none" /></div></div><div className="mt-6 flex flex-wrap gap-3"><button onClick={() => setStage("Outreach Ready")} className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-white">Mark ready</button><button onClick={() => setStage("Sent")} className="rounded-2xl bg-white px-4 py-3 text-sm font-medium text-black">Approve & send</button><button onClick={() => navigator.clipboard?.writeText(selected.outreach.dm)} className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-white">Copy to clipboard</button></div></div>}</div>;
}

function Replies({ prospects, setProspects, addLog }: { prospects: Prospect[]; setProspects: React.Dispatch<React.SetStateAction<Prospect[]>>; addLog: (module: string, message: string) => void }) {
  const threads = prospects.filter((p) => p.replies.length > 0);
  const [selected, setSelected] = useState<Prospect | null>(threads[0] || null);
  const [draft, setDraft] = useState("Absolutely — I put together a lead magnet concept and a simple way it could plug into your current content flow. Want me to send the outline over here?");
  useEffect(() => { if (!selected && threads[0]) setSelected(threads[0]); }, [threads, selected]);
  const addReply = () => { if (!selected || !draft.trim()) return; const newReply = { id: Date.now(), from: "You", text: draft, intent: "Sent", at: nowTime() }; setProspects((prev) => prev.map((p) => (p.id === selected.id ? { ...p, replies: [...p.replies, newReply], stage: "Replied" } : p))); setSelected((prev) => prev ? ({ ...prev, replies: [...prev.replies, newReply], stage: "Replied" }) : prev); addLog("replies", `Reply approved for ${selected.name}`); setDraft("Happy to send it over — I can also tailor it more tightly to your audience if you want."); };
  return <div className="grid grid-cols-1 gap-6 xl:grid-cols-[0.9fr_1.2fr_0.85fr]"><div className="rounded-3xl border border-white/10 bg-white/5 p-4"><SectionTitle title="Reply Threads" right={<Pill tone="warn">{threads.length} active</Pill>} /><div className="space-y-3">{threads.map((t) => <button key={t.id} onClick={() => setSelected(t)} className={`w-full rounded-2xl border p-4 text-left ${selected?.id === t.id ? "border-white bg-white text-black" : "border-white/10 bg-black/20 text-white"}`}><p className="font-medium">{t.name}</p><p className={`mt-1 text-sm ${selected?.id === t.id ? "text-black/70" : "text-white/60"}`}>{t.replies[t.replies.length - 1]?.text}</p></button>)}</div></div>{selected && <div className="rounded-3xl border border-white/10 bg-white/5 p-5"><SectionTitle title={selected.name} right={<Pill tone="ok">{selected.replies[selected.replies.length - 1]?.intent}</Pill>} /><div className="space-y-3">{selected.replies.map((r) => <div key={r.id} className={`max-w-[85%] rounded-3xl p-4 text-sm ${r.from === "You" ? "ml-auto bg-white text-black" : "bg-black/20 text-white"}`}><p className="font-medium">{r.from}</p><p className="mt-1">{r.text}</p><p className={`mt-2 text-xs ${r.from === "You" ? "text-black/60" : "text-white/50"}`}>{r.at}</p></div>)}</div><div className="mt-6 rounded-2xl bg-black/20 p-4"><p className="text-xs text-white/50">Draft reply</p><textarea value={draft} onChange={(e) => setDraft(e.target.value)} className="mt-2 min-h-[140px] w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none" /><div className="mt-4 flex flex-wrap gap-3"><button onClick={addReply} className="rounded-2xl bg-white px-4 py-3 text-sm font-medium text-black">Approve & send</button><button onClick={() => setDraft("Makes sense. I can keep it simple and just send the outline so you can see whether it fits before deciding anything.")} className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-white">Handle objection</button><button onClick={() => setDraft("Happy to send the sample over. If it clicks, I can also show you how it would connect to a simple funnel.")} className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-white">Offer sample</button></div></div></div>}<div className="rounded-3xl border border-white/10 bg-white/5 p-5"><SectionTitle title="Reply Assistant" /><div className="space-y-4"><div className="rounded-2xl bg-black/20 p-4"><p className="text-xs text-white/50">Detected intent</p><p className="mt-2 text-white">Interested — asking for clarity</p></div><div className="rounded-2xl bg-black/20 p-4"><p className="text-xs text-white/50">Recommended next move</p><p className="mt-2 text-white">Send the outline first, then bridge into implementation.</p></div><div className="rounded-2xl bg-black/20 p-4"><p className="text-xs text-white/50">Confidence</p><div className="mt-3 h-2 rounded-full bg-white/10"><div className="h-full w-4/5 rounded-full bg-white" /></div><p className="mt-2 text-sm text-white/60">82% confidence</p></div></div></div></div>;
}

function Pipeline({ prospects, setProspects, addLog }: { prospects: Prospect[]; setProspects: React.Dispatch<React.SetStateAction<Prospect[]>>; addLog: (module: string, message: string) => void }) {
  const move = (id: number, stage: string) => { setProspects((prev) => prev.map((p) => (p.id === id ? { ...p, stage } : p))); const name = prospects.find((p) => p.id === id)?.name || "Prospect"; addLog("pipeline", `${name} moved to ${stage}`); };
  return <div className="overflow-x-auto pb-4"><div className="grid min-w-[1200px] grid-cols-8 gap-4">{pipelineColumns.map((col) => <div key={col} className="rounded-3xl border border-white/10 bg-white/5 p-4"><div className="mb-4 flex items-center justify-between"><h3 className="font-medium text-white">{col}</h3><Pill>{prospects.filter((p) => p.stage === col).length}</Pill></div><div className="space-y-3">{prospects.filter((p) => p.stage === col).map((p) => <div key={p.id} className="rounded-2xl bg-black/20 p-3"><p className="font-medium text-white">{p.name}</p><p className="mt-1 text-sm text-white/60">{p.asset.title}</p><div className="mt-3 flex flex-wrap gap-2">{pipelineColumns.filter((c) => c !== col).slice(0, 2).map((target) => <button key={target} onClick={() => move(p.id, target)} className="rounded-xl bg-white/10 px-2.5 py-1.5 text-xs text-white">{target}</button>)}</div></div>)}</div></div>)}</div></div>;
}

function Setup({ setupSteps, setSetupSteps, addLog, setSmokeTest }: { setupSteps: SetupStep[]; setSetupSteps: React.Dispatch<React.SetStateAction<SetupStep[]>>; addLog: (module: string, message: string) => void; setSmokeTest: React.Dispatch<React.SetStateAction<{ status: string; message: string }>> }) {
  const current = setupSteps.find((s) => s.status === "missing" || s.status === "failed") || null;
  const readyCount = setupSteps.filter((s) => s.status === "connected" || s.status === "optional").length;
  const updateStep = (id: string, value: string) => setSetupSteps((prev) => prev.map((s) => (s.id === id ? { ...s, value } : s)));
  const validate = (id: string) => { setSetupSteps((prev) => prev.map((s) => s.id === id ? { ...s, status: s.value.trim().length > 5 ? "connected" : "failed" } : s)); const step = setupSteps.find((s) => s.id === id); if (step?.value.trim().length && step.value.trim().length > 5) addLog("setup", `${step.name} validated`); else addLog("setup", `${step?.name || id} failed validation`); };
  const skip = (id: string) => { const step = setupSteps.find((s) => s.id === id); setSetupSteps((prev) => prev.map((s) => (s.id === id ? { ...s, status: "optional" } : s))); addLog("setup", `${step?.name || id} skipped`); };
  const runSmokeTest = () => { const requiredOk = setupSteps.filter((s) => s.required).every((s) => s.status === "connected"); const result = requiredOk ? { status: "PASS", message: "Required services validated. Ready for live testing." } : { status: "BLOCKED", message: "Connect all required services before going live." }; setSmokeTest(result); addLog("setup", `Smoke test ${result.status.toLowerCase()}`); };
  return <div className="grid grid-cols-1 gap-6 xl:grid-cols-[0.95fr_1.2fr]"><div className="rounded-3xl border border-white/10 bg-white/5 p-5"><SectionTitle title="Deployment wizard" right={<Pill tone="info">{readyCount}/{setupSteps.length} ready</Pill>} /><div className="space-y-3">{setupSteps.map((step, idx) => <div key={step.id} className="rounded-2xl border border-white/10 bg-black/20 p-4"><div className="flex items-start justify-between gap-3"><div><p className="text-sm text-white/50">Step {idx + 1}</p><h3 className="mt-1 font-medium text-white">{step.name}</h3><p className="mt-2 text-sm text-white/60">{step.description}</p><p className="mt-2 text-xs text-white/40">{step.envKey}</p></div><Pill tone={step.status === "connected" ? "ok" : step.status === "failed" ? "hot" : step.status === "missing" ? "warn" : "info"}>{step.status}</Pill></div></div>)}</div></div><div className="rounded-3xl border border-white/10 bg-white/5 p-5"><SectionTitle title={current ? `Connect ${current.name}` : "All required services connected"} />{current ? <><div className="rounded-2xl bg-black/20 p-4"><p className="text-sm text-white/70">{current.description}</p><p className="mt-3 text-xs text-white/50">Paste the credential below. The wizard validates it before moving on to the next service.</p></div><div className="mt-4"><label className="text-sm text-white/60">{current.envKey}</label><input type="password" value={current.value} onChange={(e) => updateStep(current.id, e.target.value)} placeholder={`Enter ${current.name}`} className="mt-2 w-full rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-white outline-none placeholder:text-white/30" /></div><div className="mt-6 flex flex-wrap gap-3"><button onClick={() => validate(current.id)} className="rounded-2xl bg-white px-4 py-3 text-sm font-medium text-black">Validate & continue</button>{!current.required && <button onClick={() => skip(current.id)} className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-white">Skip optional</button>}</div></> : <div className="rounded-2xl bg-emerald-400/15 p-5"><div className="flex items-center gap-3 text-emerald-200"><CheckCircle2 className="h-5 w-5" /><p className="font-medium">Agent is ready for live testing</p></div><div className="mt-4 flex flex-wrap gap-3"><button onClick={runSmokeTest} className="rounded-2xl bg-white px-4 py-3 text-sm font-medium text-black">Run smoke test</button><button className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-white">Go live</button></div></div>}<div className="mt-8 rounded-3xl border border-white/10 bg-black/20 p-4"><div className="flex items-center gap-2"><AlertCircle className="h-4 w-4 text-white/60" /><p className="text-sm text-white/60">The wizard only asks for the next dependency it needs. Once validated, it unlocks the next step automatically.</p></div></div></div></div>;
}

function DeployPanel({ setupSteps, smokeTest, addLog }: { setupSteps: SetupStep[]; smokeTest: { status: string; message: string }; addLog: (module: string, message: string) => void }) {
  const required = setupSteps.filter((s) => s.required);
  const missing = required.filter((s) => s.status !== "connected");
  const envBlock = setupSteps.filter((s) => s.status === "connected").map((s) => `${s.envKey}=${s.value}`).join("\n");
  const copyEnv = async () => { await navigator.clipboard?.writeText(envBlock || ""); addLog("deploy", "Environment block copied"); };
  const copyChecklist = async () => { const checklist = ["1. Create a Next.js app and add this UI as the admin surface.","2. Create a Supabase project and set URL + anon key.","3. Add server env keys to Vercel.","4. Create API routes: /api/smoke-test, /api/scan, /api/export, /api/validate-key.","5. Replace localStorage with Supabase tables for prospects, logs, settings, and replies.","6. Enable auth and restrict access to operator accounts.","7. Deploy to Vercel and re-run the smoke test."].join("\n"); await navigator.clipboard?.writeText(checklist); addLog("deploy", "Deployment checklist copied"); };
  return <div className="space-y-6"><div className="grid grid-cols-1 gap-4 lg:grid-cols-3"><StatCard title="Required env keys" value={`${required.length - missing.length}/${required.length}`} sub="Validated required variables" icon={KeyRound} /><StatCard title="Smoke test" value={smokeTest.status} sub={smokeTest.message} icon={Activity} /><StatCard title="Target stack" value="Next + Supabase" sub="Prepared for Vercel deployment" icon={Cloud} /></div><div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_1fr]"><div className="rounded-3xl border border-white/10 bg-white/5 p-5"><SectionTitle title="Deployment checklist" right={<button onClick={copyChecklist} className="rounded-2xl bg-white/10 px-3 py-2 text-sm text-white"><Copy className="h-4 w-4" /></button>} /><div className="space-y-3 text-sm text-white/75">{["Create Next.js app and mount this UI as the operator dashboard.","Add Supabase for auth, database, storage, and multi-session persistence.","Add environment variables in Vercel.","Create API routes for credential validation, scans, smoke tests, and exports.","Replace local storage with database reads/writes.","Add row-level security and admin-only access.","Deploy and test end-to-end."].map((item, idx) => <div key={idx} className="rounded-2xl bg-black/20 p-4">{item}</div>)}</div></div><div className="rounded-3xl border border-white/10 bg-white/5 p-5"><SectionTitle title=".env.local block" right={<button onClick={copyEnv} className="rounded-2xl bg-white/10 px-3 py-2 text-sm text-white"><Copy className="h-4 w-4" /></button>} /><pre className="overflow-auto rounded-2xl bg-black/30 p-4 text-xs text-white/80">{envBlock || "# Connect services in Setup to generate your env block"}</pre><div className="mt-4 rounded-2xl bg-black/20 p-4 text-sm text-white/65">Missing required keys: {missing.length === 0 ? "None" : missing.map((m) => m.envKey).join(", ")}</div></div></div></div>;
}

function LogsPanel({ logs }: { logs: LogEntry[] }) {
  return <div className="rounded-3xl border border-white/10 bg-white/5 p-5"><SectionTitle title="System logs" right={<Pill tone="info">{logs.length} events</Pill>} /><div className="space-y-3">{logs.length === 0 && <p className="text-sm text-white/50">No logs yet.</p>}{logs.map((log) => <div key={log.id} className="rounded-2xl bg-black/20 p-4"><div className="flex items-center justify-between gap-3"><div className="flex items-center gap-2"><Pill tone="info">{log.module}</Pill><p className="font-medium text-white">{log.message}</p></div><p className="text-xs text-white/40">{log.at}</p></div></div>)}</div></div>;
}

function SettingsPanel({ live, setLive, addLog }: { live: boolean; setLive: (x: boolean) => void; addLog: (module: string, message: string) => void }) {
  const [rules] = useState([["Posting consistency", "+20"],["No lead magnet", "+15"],["Weak link-in-bio", "+15"],["Recent timing signal", "+10"],["Educational clarity", "+20"]]);
  return <div className="grid grid-cols-1 gap-6 lg:grid-cols-2"><div className="rounded-3xl border border-white/10 bg-white/5 p-5"><SectionTitle title="Scoring rules" /><div className="space-y-3 text-sm text-white/80">{rules.map(([label, value]) => <div key={label} className="flex items-center justify-between rounded-2xl bg-black/20 p-4"><span>{label}</span><span className="font-semibold">{value}</span></div>)}</div></div><div className="rounded-3xl border border-white/10 bg-white/5 p-5"><SectionTitle title="Agent behavior" /><div className="space-y-4">{["Require human approval before sending","Generate a dossier for every score above 80","Create reply suggestions for every inbound thread","Notify Slack when hot lead signal appears"].map((item, idx) => <div key={idx} className="flex items-center justify-between rounded-2xl bg-black/20 p-4 text-white"><span>{item}</span><div className="h-6 w-11 rounded-full bg-white/20 p-1"><div className="h-4 w-4 translate-x-5 rounded-full bg-white" /></div></div>)}<button onClick={() => { setLive(!live); addLog("settings", `Agent ${live ? "paused" : "resumed"} from settings`); }} className="w-full rounded-2xl bg-white px-4 py-3 text-sm font-medium text-black">{live ? "Pause agent" : "Resume agent"}</button></div></div></div>;
}

export default function FunnelCatalystUICanvas() {
  const loaded = typeof window !== "undefined" ? safeLoad() : null;
  const [unlocked, setUnlocked] = useState(loaded?.unlocked ?? false);
  const [current, setCurrent] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [live, setLive] = useState(loaded?.live ?? true);
  const [prospects, setProspects] = useState<Prospect[]>(loaded?.prospects ?? seedProspects);
  const [feedItems, setFeedItems] = useState(loaded?.feedItems ?? seedFeed);
  const [setupSteps, setSetupSteps] = useState<SetupStep[]>(loaded?.setupSteps ?? seedSetupSteps);
  const [logs, setLogs] = useState<LogEntry[]>(loaded?.logs ?? []);
  const [smokeTest, setSmokeTest] = useState(loaded?.smokeTest ?? { status: "NOT RUN", message: "Smoke test has not been run yet." });
  const addLog = (module: string, message: string) => setLogs((prev) => [{ id: Date.now() + Math.random(), module, message, at: nowTime() }, ...prev].slice(0, 50));
  useEffect(() => { const payload = { unlocked, prospects, feedItems, setupSteps, logs, live, smokeTest }; localStorage.setItem(STORAGE_KEY, JSON.stringify(payload)); }, [unlocked, prospects, feedItems, setupSteps, logs, live, smokeTest]);
  const deploymentProgress = Math.round((setupSteps.filter((s) => s.status === "connected" || s.status === "optional").length / setupSteps.length) * 100);
  const runScan = () => {
    const nextId = Math.max(...prospects.map((p) => p.id)) + 1;
    const newProspect: Prospect = { id: nextId, name: `New Creator ${nextId}`, platform: "YouTube", handle: `@creator${nextId}`, followers: `${8 + nextId}.1k`, niche: "Creator Education", bio: "Helping audiences learn systems that make content easier to monetize.", themes: ["systems", "monetization", "creator growth"], gap: "No lead magnet or list capture", linkStatus: "No clear CTA", score: 79, status: "New", stage: "New", lastPost: "just now", hot: nextId % 2 === 0, note: "Detected a monetization gap from recent content themes.", asset: { title: "The Audience Conversion Starter", subtitle: "A simple next-step framework to turn attention into leads.", pages: ["Cover", "The missing bridge", "Framework", "Prompt page", "CTA"] }, outreach: { dm: "I looked through your recent content and saw a clear opportunity to turn attention into leads. I mocked up a simple freebie concept based on your themes — want me to send it over?", email: "Subject: Quick freebie concept from your recent content\n\nHey...", loom: "I mapped your recent content into a lightweight lead magnet concept that could tighten your funnel..." }, replies: [] };
    setProspects((prev) => [newProspect, ...prev]);
    setFeedItems((prev) => [{ id: Date.now(), title: `${newProspect.name} added from scan`, body: "Fresh prospect added to the workspace after a manual scan trigger.", action: "Review Prospect", severity: newProspect.hot ? "hot" : "info" }, ...prev].slice(0, 8));
    addLog("scan", `Manual scan added ${newProspect.name}`);
  };
  const exportState = () => { const blob = new Blob([JSON.stringify({ prospects, setupSteps, logs, feedItems, smokeTest }, null, 2)], { type: "application/json" }); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = "funnel-catalyst-export.json"; a.click(); URL.revokeObjectURL(url); addLog("system", "Workspace exported as JSON"); };
  const resetWorkspace = () => { localStorage.removeItem(STORAGE_KEY); setUnlocked(false); setProspects(seedProspects); setFeedItems(seedFeed); setSetupSteps(seedSetupSteps); setLogs([]); setSmokeTest({ status: "NOT RUN", message: "Smoke test has not been run yet." }); };
  if (!unlocked) return <AuthGate unlocked={unlocked} setUnlocked={setUnlocked} />;
  return <div className="flex h-screen bg-[#0f1324] text-white"><Sidebar current={current} setCurrent={setCurrent} deploymentProgress={deploymentProgress} /><div className="flex min-w-0 flex-1 flex-col"><TopBar search={search} setSearch={setSearch} live={live} setLive={setLive} onRun={runScan} onExport={exportState} onReset={resetWorkspace} /><main className="min-h-0 flex-1 overflow-auto px-6 py-6">{current === "Dashboard" && <Dashboard prospects={prospects} feedItems={feedItems} setupSteps={setupSteps} logs={logs} smokeTest={smokeTest} />}{current === "Prospects" && <Prospects prospects={prospects} setProspects={setProspects} search={search} addLog={addLog} />}{current === "Outreach" && <Outreach prospects={prospects} setProspects={setProspects} addLog={addLog} />}{current === "Replies" && <Replies prospects={prospects} setProspects={setProspects} addLog={addLog} />}{current === "Pipeline" && <Pipeline prospects={prospects} setProspects={setProspects} addLog={addLog} />}{current === "Setup" && <Setup setupSteps={setupSteps} setSetupSteps={setSetupSteps} addLog={addLog} setSmokeTest={setSmokeTest} />}{current === "Deploy" && <DeployPanel setupSteps={setupSteps} smokeTest={smokeTest} addLog={addLog} />}{current === "Logs" && <LogsPanel logs={logs} />}{current === "Settings" && <SettingsPanel live={live} setLive={setLive} addLog={addLog} />}</main></div></div>;
}
