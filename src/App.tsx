import React, { useMemo, useState } from "react";

const stages = ["New", "Qualified", "Proposal", "Negotiation", "Won", "Lost"] as const;
type OpportunityStage = (typeof stages)[number];

type LeadStatus = "New" | "Contacted" | "Qualified" | "Disqualified";
type Priority = "Low" | "Medium" | "High";
type TabId = "overview" | "stories" | "data" | "wireframes" | "prototype" | "prompts" | "risks";

type Lead = {
  id: string;
  name: string;
  company: string;
  email: string;
  source: string;
  status: LeadStatus;
  owner: string;
  priority: Priority;
  createdDate: string;
};

type Account = {
  id: string;
  name: string;
  industry: string;
  country: string;
  owner: string;
  annualRevenue: number;
  activeOpportunities: number;
};

type Contact = {
  id: string;
  fullName: string;
  role: string;
  accountName: string;
  email: string;
  phone: string;
  decisionMaker: boolean;
};

type Opportunity = {
  id: string;
  title: string;
  accountName: string;
  stage: OpportunityStage;
  estimatedRevenue: number;
  expectedCloseDate: string;
  owner: string;
  probability: number;
};

type UserStory = {
  id: string;
  role: string;
  need: string;
  value: string;
  acceptanceCriteria: string[];
};

type DataEntity = {
  name: string;
  purpose: string;
  keyFields: string[];
  relationships: string[];
};

type TabConfig = {
  id: TabId;
  label: string;
  icon: string;
};

const leads: Lead[] = [
  {
    id: "L-1001",
    name: "Lead Alpha",
    company: "Demo Retail Company",
    email: "lead.alpha@example.com",
    source: "LinkedIn",
    status: "New",
    owner: "Sales Rep",
    priority: "High",
    createdDate: "2026-04-18",
  },
  {
    id: "L-1002",
    name: "Lead Beta",
    company: "Demo Construction Company",
    email: "lead.beta@example.com",
    source: "Website form",
    status: "Contacted",
    owner: "Sales Rep",
    priority: "Medium",
    createdDate: "2026-04-19",
  },
  {
    id: "L-1003",
    name: "Lead Gamma",
    company: "Demo Financial Services Company",
    email: "lead.gamma@example.com",
    source: "Referral",
    status: "Qualified",
    owner: "Sales Manager",
    priority: "High",
    createdDate: "2026-04-20",
  },
  {
    id: "L-1004",
    name: "Lead Delta",
    company: "Demo Education Company",
    email: "lead.delta@example.com",
    source: "Webinar",
    status: "Disqualified",
    owner: "Sales Rep",
    priority: "Low",
    createdDate: "2026-04-21",
  },
];

const accounts: Account[] = [
  {
    id: "A-2001",
    name: "Demo Retail Company",
    industry: "Retail",
    country: "Ukraine",
    owner: "Sales Rep",
    annualRevenue: 850000,
    activeOpportunities: 2,
  },
  {
    id: "A-2002",
    name: "Demo Construction Company",
    industry: "Construction",
    country: "Ukraine",
    owner: "Sales Manager",
    annualRevenue: 1250000,
    activeOpportunities: 1,
  },
  {
    id: "A-2003",
    name: "Demo Financial Services Company",
    industry: "Financial Services",
    country: "Poland",
    owner: "Sales Manager",
    annualRevenue: 2100000,
    activeOpportunities: 3,
  },
];

const contacts: Contact[] = [
  {
    id: "C-3001",
    fullName: "Contact Alpha",
    role: "Head of Sales",
    accountName: "Demo Retail Company",
    email: "contact.alpha@example.com",
    phone: "+000 000 000 101",
    decisionMaker: true,
  },
  {
    id: "C-3002",
    fullName: "Contact Beta",
    role: "Operations Director",
    accountName: "Demo Construction Company",
    email: "contact.beta@example.com",
    phone: "+000 000 000 102",
    decisionMaker: true,
  },
  {
    id: "C-3003",
    fullName: "Contact Gamma",
    role: "CRM Coordinator",
    accountName: "Demo Financial Services Company",
    email: "contact.gamma@example.com",
    phone: "+000 000 000 103",
    decisionMaker: false,
  },
];

const opportunities: Opportunity[] = [
  {
    id: "O-4001",
    title: "CRM implementation discovery",
    accountName: "Demo Retail Company",
    stage: "Qualified",
    estimatedRevenue: 18000,
    expectedCloseDate: "2026-05-15",
    owner: "Sales Rep",
    probability: 40,
  },
  {
    id: "O-4002",
    title: "Approval workflow automation",
    accountName: "Demo Construction Company",
    stage: "Proposal",
    estimatedRevenue: 27000,
    expectedCloseDate: "2026-05-28",
    owner: "Sales Manager",
    probability: 55,
  },
  {
    id: "O-4003",
    title: "Sales CRM rollout planning",
    accountName: "Demo Financial Services Company",
    stage: "Negotiation",
    estimatedRevenue: 62000,
    expectedCloseDate: "2026-06-10",
    owner: "Sales Manager",
    probability: 70,
  },
  {
    id: "O-4004",
    title: "Customer service process mapping",
    accountName: "Demo Retail Company",
    stage: "Won",
    estimatedRevenue: 14000,
    expectedCloseDate: "2026-04-25",
    owner: "Sales Rep",
    probability: 100,
  },
  {
    id: "O-4005",
    title: "Legacy CRM migration assessment",
    accountName: "Demo Financial Services Company",
    stage: "New",
    estimatedRevenue: 22000,
    expectedCloseDate: "2026-05-05",
    owner: "Sales Rep",
    probability: 20,
  },
];

const userStories: UserStory[] = [
  {
    id: "US-01",
    role: "Sales Representative",
    need: "create and qualify leads",
    value: "so that potential customers are tracked from the first contact",
    acceptanceCriteria: [
      "A lead cannot be created without name, company, email, source, status, owner, and created date.",
      "A lead can have one of the following statuses: New, Contacted, Qualified, Disqualified.",
      "A qualified lead can be converted into an account, contact, and opportunity.",
    ],
  },
  {
    id: "US-02",
    role: "Sales Manager",
    need: "view pipeline by opportunity stage",
    value: "so that I can understand expected revenue and sales risk",
    acceptanceCriteria: [
      "Dashboard shows opportunity count by stage.",
      "Dashboard shows total estimated revenue for open opportunities.",
      "Won and Lost opportunities are separated from open pipeline metrics.",
    ],
  },
  {
    id: "US-03",
    role: "CRM Administrator",
    need: "manage reference values such as lead statuses and opportunity stages",
    value: "so that sales data remains consistent",
    acceptanceCriteria: [
      "Only Admin can modify reference values.",
      "Existing records keep their values after a reference list update.",
      "All changes to reference values are auditable.",
    ],
  },
  {
    id: "US-04",
    role: "Sales Representative",
    need: "update opportunity stage and expected close date",
    value: "so that the sales pipeline stays up to date",
    acceptanceCriteria: [
      "Opportunity stage must be selected from the approved stage list.",
      "Expected close date cannot be in the past for open opportunities.",
      "Estimated revenue must be greater than zero for active opportunities.",
    ],
  },
];

const dataEntities: DataEntity[] = [
  {
    name: "Lead",
    purpose: "Stores potential customer interest before qualification.",
    keyFields: ["Name", "Company", "Email", "Source", "Status", "Owner", "Priority", "Created Date"],
    relationships: ["Can be converted to Account", "Can create Contact", "Can create Opportunity"],
  },
  {
    name: "Account",
    purpose: "Stores company or organization data for qualified customers.",
    keyFields: ["Name", "Industry", "Country", "Owner", "Annual Revenue"],
    relationships: ["Has many Contacts", "Has many Opportunities"],
  },
  {
    name: "Contact",
    purpose: "Stores people related to customer accounts.",
    keyFields: ["Full Name", "Role", "Account", "Email", "Phone", "Decision Maker"],
    relationships: ["Belongs to Account", "Can be linked to Activities"],
  },
  {
    name: "Opportunity",
    purpose: "Stores potential sales deals and pipeline value.",
    keyFields: ["Title", "Account", "Stage", "Estimated Revenue", "Expected Close Date", "Owner", "Probability"],
    relationships: ["Belongs to Account", "Can have Activities", "Can be Won or Lost"],
  },
  {
    name: "Activity",
    purpose: "Stores sales interactions such as calls, meetings, and emails.",
    keyFields: ["Type", "Subject", "Related Record", "Due Date", "Owner", "Status"],
    relationships: ["Can relate to Lead, Contact, Account, or Opportunity"],
  },
];

const prompts = [
  {
    title: "Prompt 1 — Product requirements",
    text: "Create a Product Requirements Document for a Mini CRM prototype for a small sales team. Include business goal, target users, core entities, must-have features, out-of-scope items, assumptions, constraints, and acceptance criteria. Keep the scope suitable for a learning prototype, not a production system.",
  },
  {
    title: "Prompt 2 — Data model",
    text: "Design a simple CRM data model with Lead, Account, Contact, Opportunity, and Activity. For each entity, list fields, data types, required fields, relationships, validation rules, and sample records. Explain the model in beginner-friendly language.",
  },
  {
    title: "Prompt 3 — Wireframes",
    text: "Create text-based wireframes for a Mini CRM with Dashboard, Leads list, Accounts list, Contacts list, Opportunities pipeline, and Record details. Include navigation, filters, key actions, and empty-state behavior.",
  },
  {
    title: "Prompt 4 — Prototype implementation",
    text: "Build a single-page React prototype of a Mini CRM using sample data. Include dashboard metrics, opportunity pipeline chart, searchable leads table, account cards, contacts table, and opportunity list. Keep it frontend-only and clearly mark it as a prototype.",
  },
  {
    title: "Prompt 5 — Review and risks",
    text: "Review this Mini CRM prototype as a senior solution architect. Identify missing security controls, data validation gaps, scalability risks, test cases, accessibility issues, and what must be added before production use.",
  },
];

const productionChecklist = [
  "Authentication and role-based access control",
  "Field-level validation and server-side validation",
  "Audit history for critical changes",
  "Real database instead of sample frontend data",
  "Secure API with authorization checks",
  "Error handling and user-friendly messages",
  "Unit, integration, and user acceptance testing",
  "Data privacy and retention rules",
  "Performance testing for larger datasets",
  "Backup, monitoring, logging, and support process",
];

const tabs: TabConfig[] = [
  { id: "overview", label: "Overview", icon: "📘" },
  { id: "stories", label: "User stories", icon: "✅" },
  { id: "data", label: "Data model", icon: "🗄️" },
  { id: "wireframes", label: "Wireframes", icon: "🧩" },
  { id: "prototype", label: "Prototype", icon: "✨" },
  { id: "prompts", label: "Copilot prompts", icon: "🪄" },
  { id: "risks", label: "Production risks", icon: "🛡️" },
];

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function classNames(...classes: Array<string | false | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

function Badge({ children, tone = "default" }: { children: React.ReactNode; tone?: "default" | "success" | "warning" | "danger" | "info" }) {
  const tones = {
    default: "bg-slate-100 text-slate-700 ring-slate-200",
    success: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    warning: "bg-amber-50 text-amber-700 ring-amber-200",
    danger: "bg-rose-50 text-rose-700 ring-rose-200",
    info: "bg-blue-50 text-blue-700 ring-blue-200",
  };

  return <span className={classNames("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1", tones[tone])}>{children}</span>;
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={classNames("rounded-2xl border border-slate-200 bg-white p-5 shadow-sm", className)}>{children}</div>;
}

function SectionTitle({ icon, title, subtitle }: { icon: string; title: string; subtitle: string }) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-lg text-white">{icon}</div>
      <div>
        <h2 className="text-xl font-semibold text-slate-950">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-slate-600">{subtitle}</p>
      </div>
    </div>
  );
}

function MetricCard({ title, value, note, icon }: { title: string; value: string; note: string; icon: string }) {
  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-2xl font-semibold text-slate-950">{value}</p>
          <p className="mt-2 text-xs text-slate-500">{note}</p>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-xl text-slate-700">{icon}</div>
      </div>
    </Card>
  );
}

function SimpleBarChart({ data }: { data: Array<{ stage: OpportunityStage; revenue: number }> }) {
  const maxRevenue = Math.max(...data.map((item) => item.revenue), 1);

  return (
    <div className="space-y-3">
      {data.map((item) => {
        const width = Math.max((item.revenue / maxRevenue) * 100, item.revenue > 0 ? 8 : 0);
        return (
          <div key={item.stage}>
            <div className="mb-1 flex justify-between text-xs text-slate-500">
              <span>{item.stage}</span>
              <span>{formatCurrency(item.revenue)}</span>
            </div>
            <div className="h-8 rounded-full bg-slate-100">
              <div className="flex h-8 items-center rounded-full bg-slate-900 px-3 text-xs font-medium text-white" style={{ width: `${width}%` }}>
                {item.revenue > 0 ? item.stage : ""}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function SimpleDistribution({ data }: { data: Array<{ name: string; value: number }> }) {
  const total = data.reduce((sum, item) => sum + item.value, 0) || 1;

  return (
    <div className="space-y-3">
      {data.map((item) => {
        const percentage = Math.round((item.value / total) * 100);
        return (
          <div key={item.name}>
            <div className="mb-1 flex justify-between text-xs text-slate-500">
              <span>{item.name}</span>
              <span>{item.value} · {percentage}%</span>
            </div>
            <div className="h-7 rounded-full bg-slate-100">
              <div className="h-7 rounded-full bg-blue-600" style={{ width: `${Math.max(percentage, item.value > 0 ? 8 : 0)}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Overview() {
  return (
    <div>
      <SectionTitle
        icon="📘"
        title="Mini CRM learning case"
        subtitle="A guided BA / Functional Consultant case that follows the vibe coding process: requirements, data model, wireframes, prototype, prompts, and production risks."
      />
      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-slate-950">Product Requirements Document</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-slate-700">Business goal</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">Create a simple CRM prototype for a small sales team to track leads, accounts, contacts, opportunities, and pipeline visibility.</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700">Target users</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">Sales Representative, Sales Manager, CRM Administrator, and Business Stakeholder.</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700">Must-have scope</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">Dashboard, lead tracking, account overview, contact list, opportunity pipeline, search, and basic sample data.</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700">Out of scope</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">Real authentication, backend API, database persistence, production deployment, email integration, and payment processing.</p>
            </div>
          </div>
          <div className="mt-5 rounded-2xl bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-800">Learning objective</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">Practice how a BA or Functional Consultant can transform a vague business idea into structured requirements, then use AI assistance to create a safe learning prototype.</p>
          </div>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold text-slate-950">Vibe coding phases</h3>
          <div className="mt-4 space-y-3">
            {[
              ["1", "Envision and plan", "Clarify problem, users, requirements, data, and quality rules."],
              ["2", "Initial prototype", "Generate a working front-end prototype with sample data."],
              ["3", "Iterate and refine", "Review, test, improve, and identify production gaps."],
            ].map(([num, title, text]) => (
              <div key={num} className="flex gap-3 rounded-2xl bg-slate-50 p-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">{num}</div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{title}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function Stories() {
  return (
    <div>
      <SectionTitle icon="✅" title="User stories and acceptance criteria" subtitle="This section converts business needs into testable statements that AI tools can understand and implementation teams can verify." />
      <div className="grid gap-5 lg:grid-cols-2">
        {userStories.map((story) => (
          <Card key={story.id}>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="info">{story.id}</Badge>
              <Badge>{story.role}</Badge>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-700">
              <span className="font-semibold">As a {story.role}</span>, I want to {story.need}, {story.value}.
            </p>
            <div className="mt-4">
              <p className="text-sm font-semibold text-slate-800">Acceptance criteria</p>
              <ul className="mt-2 space-y-2">
                {story.acceptanceCriteria.map((criterion) => (
                  <li key={criterion} className="flex gap-2 text-sm leading-6 text-slate-600"><span className="text-emerald-600">✓</span>{criterion}</li>
                ))}
              </ul>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function DataModel() {
  return (
    <div>
      <SectionTitle icon="🗄️" title="Data model" subtitle="A clear data model prevents a prototype from becoming a collection of random screens without business logic." />
      <div className="grid gap-5 lg:grid-cols-2">
        {dataEntities.map((entity) => (
          <Card key={entity.name}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-slate-950">{entity.name}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">{entity.purpose}</p>
              </div>
              <span className="text-xl">🗄️</span>
            </div>
            <div className="mt-4">
              <p className="text-sm font-semibold text-slate-800">Key fields</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {entity.keyFields.map((field) => <Badge key={field}>{field}</Badge>)}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm font-semibold text-slate-800">Relationships</p>
              <ul className="mt-2 space-y-1">
                {entity.relationships.map((relationship) => <li key={relationship} className="flex gap-2 text-sm leading-6 text-slate-600"><span>→</span>{relationship}</li>)}
              </ul>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Wireframes() {
  const wireframes = [
    { title: "Dashboard", blocks: ["Top metrics", "Pipeline chart", "Recent leads", "Open opportunities", "Quick actions"] },
    { title: "Leads", blocks: ["Search field", "Status filter", "Leads table", "Create lead button", "Convert lead action"] },
    { title: "Accounts", blocks: ["Account cards", "Industry filter", "Revenue summary", "Related contacts", "Related opportunities"] },
    { title: "Opportunities", blocks: ["Pipeline stages", "Stage filter", "Revenue by stage", "Expected close date", "Owner filter"] },
  ];

  return (
    <div>
      <SectionTitle icon="🧩" title="Text wireframes" subtitle="Wireframes show screen structure before detailed design or coding. They help validate user flow and missing requirements early." />
      <div className="grid gap-5 lg:grid-cols-2">
        {wireframes.map((wireframe) => (
          <Card key={wireframe.title}>
            <h3 className="text-lg font-semibold text-slate-950">{wireframe.title}</h3>
            <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4">
              <div className="rounded-xl bg-white p-3 text-sm font-semibold text-slate-700 shadow-sm">{wireframe.title} screen</div>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                {wireframe.blocks.map((block) => <div key={block} className="rounded-xl bg-white p-3 text-sm text-slate-600 shadow-sm">{block}</div>)}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Prototype() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | LeadStatus>("All");
  const [stageFilter, setStageFilter] = useState<"All" | OpportunityStage>("All");

  const openOpportunities = opportunities.filter((opportunity) => opportunity.stage !== "Won" && opportunity.stage !== "Lost");
  const totalPipeline = openOpportunities.reduce((sum, opportunity) => sum + opportunity.estimatedRevenue, 0);
  const weightedPipeline = openOpportunities.reduce((sum, opportunity) => sum + opportunity.estimatedRevenue * (opportunity.probability / 100), 0);
  const wonRevenue = opportunities.filter((opportunity) => opportunity.stage === "Won").reduce((sum, opportunity) => sum + opportunity.estimatedRevenue, 0);

  const chartData = stages.map((stage) => ({
    stage,
    revenue: opportunities.filter((opportunity) => opportunity.stage === stage).reduce((sum, opportunity) => sum + opportunity.estimatedRevenue, 0),
  }));

  const leadStatusData = (["New", "Contacted", "Qualified", "Disqualified"] as LeadStatus[]).map((status) => ({
    name: status,
    value: leads.filter((lead) => lead.status === status).length,
  }));

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const searchMatch = [lead.name, lead.company, lead.email, lead.source, lead.owner].join(" ").toLowerCase().includes(search.toLowerCase());
      const statusMatch = statusFilter === "All" || lead.status === statusFilter;
      return searchMatch && statusMatch;
    });
  }, [search, statusFilter]);

  const filteredOpportunities = useMemo(() => opportunities.filter((opportunity) => stageFilter === "All" || opportunity.stage === stageFilter), [stageFilter]);

  return (
    <div>
      <SectionTitle icon="✨" title="Interactive Mini CRM prototype" subtitle="A frontend-only learning prototype with sample data. It demonstrates screens and behavior, but it is not a production application." />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Open pipeline" value={formatCurrency(totalPipeline)} note="Excludes Won and Lost" icon="📊" />
        <MetricCard title="Weighted pipeline" value={formatCurrency(weightedPipeline)} note="Revenue × probability" icon="📈" />
        <MetricCard title="Won revenue" value={formatCurrency(wonRevenue)} note="Closed won opportunities" icon="✅" />
        <MetricCard title="Active accounts" value={String(accounts.length)} note="Qualified customer companies" icon="👥" />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <h3 className="text-lg font-semibold text-slate-950">Pipeline by stage</h3>
          <div className="mt-4"><SimpleBarChart data={chartData} /></div>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold text-slate-950">Lead status</h3>
          <div className="mt-4"><SimpleDistribution data={leadStatusData} /></div>
        </Card>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-2">
        <Card>
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <h3 className="text-lg font-semibold text-slate-950">Leads</h3>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input value={search} onChange={(event) => setSearch(event.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-slate-400" placeholder="Search leads..." />
              <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as "All" | LeadStatus)} className="rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-slate-400">
                <option>All</option><option>New</option><option>Contacted</option><option>Qualified</option><option>Disqualified</option>
              </select>
            </div>
          </div>
          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-4 py-3">Lead</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Priority</th><th className="px-4 py-3">Owner</th></tr></thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3"><p className="font-medium text-slate-900">{lead.name}</p><p className="text-xs text-slate-500">{lead.company}</p></td>
                    <td className="px-4 py-3"><Badge tone={lead.status === "Qualified" ? "success" : lead.status === "Disqualified" ? "danger" : "info"}>{lead.status}</Badge></td>
                    <td className="px-4 py-3"><Badge tone={lead.priority === "High" ? "warning" : "default"}>{lead.priority}</Badge></td>
                    <td className="px-4 py-3 text-slate-600">{lead.owner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <h3 className="text-lg font-semibold text-slate-950">Opportunities</h3>
            <select value={stageFilter} onChange={(event) => setStageFilter(event.target.value as "All" | OpportunityStage)} className="rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-slate-400">
              <option>All</option>{stages.map((stage) => <option key={stage}>{stage}</option>)}
            </select>
          </div>
          <div className="mt-4 space-y-3">
            {filteredOpportunities.map((opportunity) => (
              <div key={opportunity.id} className="rounded-2xl border border-slate-200 p-4 hover:bg-slate-50">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div><p className="font-semibold text-slate-950">{opportunity.title}</p><p className="mt-1 text-sm text-slate-500">{opportunity.accountName} · {opportunity.owner}</p></div>
                  <Badge tone={opportunity.stage === "Won" ? "success" : opportunity.stage === "Lost" ? "danger" : "info"}>{opportunity.stage}</Badge>
                </div>
                <div className="mt-3 grid gap-3 text-sm md:grid-cols-3">
                  <div><p className="text-xs text-slate-500">Estimated revenue</p><p className="font-medium text-slate-800">{formatCurrency(opportunity.estimatedRevenue)}</p></div>
                  <div><p className="text-xs text-slate-500">Close date</p><p className="font-medium text-slate-800">{opportunity.expectedCloseDate}</p></div>
                  <div><p className="text-xs text-slate-500">Probability</p><p className="font-medium text-slate-800">{opportunity.probability}%</p></div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-2">
        <Card>
          <h3 className="text-lg font-semibold text-slate-950">Accounts</h3>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {accounts.map((account) => (
              <div key={account.id} className="rounded-2xl border border-slate-200 p-4">
                <p className="font-semibold text-slate-950">{account.name}</p>
                <p className="mt-1 text-sm text-slate-500">{account.industry} · {account.country}</p>
                <div className="mt-3 flex flex-wrap gap-2"><Badge>{account.owner}</Badge><Badge tone="info">{account.activeOpportunities} open opps</Badge><Badge tone="success">{formatCurrency(account.annualRevenue)}</Badge></div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold text-slate-950">Contacts</h3>
          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Account</th><th className="px-4 py-3">Role</th><th className="px-4 py-3">Decision maker</th></tr></thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {contacts.map((contact) => (
                  <tr key={contact.id} className="hover:bg-slate-50"><td className="px-4 py-3 font-medium text-slate-900">{contact.fullName}</td><td className="px-4 py-3 text-slate-600">{contact.accountName}</td><td className="px-4 py-3 text-slate-600">{contact.role}</td><td className="px-4 py-3">{contact.decisionMaker ? <Badge tone="success">Yes</Badge> : <Badge>No</Badge>}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}

function PromptPack() {
  return (
    <div>
      <SectionTitle icon="🪄" title="GitHub Copilot prompt pack" subtitle="Use these prompts one by one. The goal is to guide Copilot like a BA/Functional Consultant, not to ask for the whole system at once." />
      <div className="space-y-4">
        {prompts.map((prompt) => (
          <Card key={prompt.title}>
            <h3 className="text-base font-semibold text-slate-950">{prompt.title}</h3>
            <div className="mt-3 rounded-2xl bg-slate-950 p-4 text-sm leading-6 text-slate-100">{prompt.text}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Risks() {
  return (
    <div>
      <SectionTitle icon="🛡️" title="Production readiness and risks" subtitle="This prototype is useful for learning and stakeholder discussion. These items are required before treating it as a real business system." />
      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <h3 className="text-lg font-semibold text-slate-950">Production checklist</h3>
          <ul className="mt-4 space-y-3">
            {productionChecklist.map((item) => <li key={item} className="flex gap-2 text-sm leading-6 text-slate-600"><span className="text-emerald-600">✓</span>{item}</li>)}
          </ul>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold text-slate-950">Microsoft stack mapping</h3>
          <div className="mt-4 space-y-3">
            {[
              ["Dynamics 365 Sales", "Standard CRM capabilities: leads, accounts, contacts, opportunities, activities, dashboards."],
              ["Dataverse", "Secure data platform for business tables, relationships, validation, roles, and audit."],
              ["Power Apps", "Model-driven app experience for forms, views, dashboards, and business process flows."],
              ["Power Automate", "Approvals, notifications, lead assignment, follow-up reminders, and process automation."],
              ["Power BI", "Advanced reporting and sales analytics when dashboard needs grow."],
            ].map(([name, description]) => (
              <div key={name} className="rounded-2xl bg-slate-50 p-4"><p className="text-sm font-semibold text-slate-800">{name}</p><p className="mt-1 text-sm leading-6 text-slate-600">{description}</p></div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

export default function MiniCrmBaFcLearningCase() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const currentTab = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];

  return (
    <div className="min-h-screen bg-slate-50 p-4 text-slate-950 md:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 overflow-hidden rounded-3xl bg-slate-950 p-6 text-white shadow-sm md:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm text-slate-200 ring-1 ring-white/15"><span>✨</span>Vibe coding learning artifact</div>
              <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Mini CRM for a small sales team</h1>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300 md:text-base">A complete BA / Functional Consultant case: PRD, user stories, data model, wireframes, interactive prototype, Copilot prompts, and production-readiness checklist.</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
              <p className="text-sm text-slate-300">Current section</p>
              <div className="mt-2 flex items-center gap-2 text-lg font-semibold"><span>{currentTab.icon}</span>{currentTab.label}</div>
            </div>
          </div>
        </div>

        <div className="mb-6 flex gap-2 overflow-x-auto rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200">
          {tabs.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={classNames("flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition", selected ? "bg-slate-950 text-white" : "text-slate-600 hover:bg-slate-100 hover:text-slate-950")}>
                <span>{tab.icon}</span>{tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === "overview" && <Overview />}
        {activeTab === "stories" && <Stories />}
        {activeTab === "data" && <DataModel />}
        {activeTab === "wireframes" && <Wireframes />}
        {activeTab === "prototype" && <Prototype />}
        {activeTab === "prompts" && <PromptPack />}
        {activeTab === "risks" && <Risks />}
      </div>
    </div>
  );
}
