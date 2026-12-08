import { useMemo, useState } from "react";
import {
  Activity, ArrowDownLeft, ArrowUpRight, Bell, ChevronDown, CircleHelp,
  Clock3, Download, FileText, Filter, HandCoins, LayoutDashboard, Menu,
  MoreHorizontal, Plus, Search, Settings, ShieldCheck, SlidersHorizontal,
  Users, Wallet, X, Check, Landmark, MapPin, CalendarDays, ExternalLink,
} from "lucide-react";

type Status = "Completed" | "Processing" | "Pending";
type Distribution = { id: string; recipient: string; programme: string; region: string; amount: number; date: string; status: Status; reference: string };

const initialDistributions: Distribution[] = [
  { id: "AL-2048", recipient: "Household 024", programme: "Northern Food Support", region: "Kano, Nigeria", amount: 125, date: "08 Dec 2026", status: "Completed", reference: "DEMO…8F21" },
  { id: "AL-2047", recipient: "Household 018", programme: "Northern Food Support", region: "Kano, Nigeria", amount: 125, date: "08 Dec 2026", status: "Processing", reference: "Awaiting confirmation" },
  { id: "AL-2046", recipient: "Family 112", programme: "School Starter Kits", region: "Kaduna, Nigeria", amount: 80, date: "07 Dec 2026", status: "Completed", reference: "DEMO…31AC" },
  { id: "AL-2045", recipient: "Household 067", programme: "Clean Water Initiative", region: "Niger, Nigeria", amount: 60, date: "07 Dec 2026", status: "Pending", reference: "Not submitted" },
  { id: "AL-2044", recipient: "Family 083", programme: "School Starter Kits", region: "Kaduna, Nigeria", amount: 80, date: "06 Dec 2026", status: "Completed", reference: "DEMO…A902" },
];

const programmes = [
  { name: "Northern Food Support", code: "PRG-001", location: "Kano State, Nigeria", raised: 18400, target: 25000, people: 147, color: "green", state: "Active" },
  { name: "School Starter Kits", code: "PRG-002", location: "Kaduna State, Nigeria", raised: 12600, target: 18000, people: 92, color: "blue", state: "Active" },
  { name: "Clean Water Initiative", code: "PRG-003", location: "Niger State, Nigeria", raised: 8200, target: 20000, people: 64, color: "orange", state: "Needs funding" },
];

const money = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export default function App() {
  const [page, setPage] = useState("Overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [distributions, setDistributions] = useState(initialDistributions);
  const [showModal, setShowModal] = useState(false);
  const [programmeName, setProgrammeName] = useState("");
  const [programmeGoal, setProgrammeGoal] = useState("");

  const filtered = useMemo(() => distributions.filter((item) => {
    const matches = [item.id, item.recipient, item.programme, item.region].join(" ").toLowerCase().includes(query.toLowerCase());
    return matches && (filter === "All" || item.status === filter);
  }), [distributions, query, filter]);

  const completeNext = (id: string) => setDistributions((items) => items.map((item) => item.id === id && item.status !== "Completed" ? { ...item, status: "Completed", reference: "DEMO…NEW1" } : item));

  const nav = [
    { label: "Overview", icon: LayoutDashboard },
    { label: "Programmes", icon: HandCoins },
    { label: "Distributions", icon: ArrowUpRight },
    { label: "Activity", icon: Activity },
  ];

  const title = page === "Overview" ? "Good morning, team" : page;
  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand"><div className="brand-mark"><ShieldCheck size={21} /></div><span>AidLedger</span><button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X /></button></div>
        <div className="workspace"><div className="org-avatar">H</div><div><strong>HopeWorks Africa</strong><small>Organization workspace</small></div><ChevronDown size={15} /></div>
        <div className="nav-label">WORKSPACE</div>
        <nav>{nav.map(({ label, icon: Icon }) => <button key={label} className={page === label ? "nav-item active" : "nav-item"} onClick={() => { setPage(label); setMobileOpen(false); }}><Icon size={18} /><span>{label}</span>{label === "Distributions" && <span className="nav-count">12</span>}</button>)}</nav>
        <div className="nav-label management-label">MANAGEMENT</div>
        <button className="nav-item" onClick={() => setPage("Beneficiaries")}><Users size={18} /><span>Beneficiaries</span></button>
        <button className="nav-item" onClick={() => setPage("Reports")}><FileText size={18} /><span>Reports</span></button>
        <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={17} /></div><strong>Need a hand?</strong><p>Explore the AidLedger guide to get started.</p><button onClick={() => alert("Help centre is planned for a future release.")}>Visit help centre <ExternalLink size={12} /></button></div><button className="nav-item" onClick={() => setPage("Settings")}><Settings size={18} /><span>Settings</span></button><div className="profile"><div className="profile-avatar">AM</div><div><strong>Admin Member</strong><small>Administrator</small></div><MoreHorizontal size={18} /></div></div>
      </aside>

      {mobileOpen && <button className="scrim" onClick={() => setMobileOpen(false)} aria-label="Close navigation" />}
      <main className="main-content">
        <header className="topbar"><button className="menu-toggle" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu /></button><div className="breadcrumb">Workspace <span>/</span> <strong>{page}</strong></div><div className="top-actions"><div className="environment"><span /> DEMO ENVIRONMENT</div><button className="icon-button" aria-label="Notifications"><Bell size={18} /><i /></button><div className="top-avatar">AM</div></div></header>
        <div className="page-wrap">
          <div className="page-heading"><div><div className="eyebrow">{page === "Overview" ? "TUESDAY, DECEMBER 8, 2026" : "HOPEWORKS AFRICA"}</div><h1>{title}{page === "Overview" && <span> 👋</span>}</h1><p>{page === "Overview" ? "Here’s what’s happening across your aid programmes." : `Manage and review your organization's ${page.toLowerCase()}.`}</p></div><div className="heading-actions"><button className="button secondary" onClick={() => alert("Your demo report is being prepared in a future release.")}><Download size={16} /> Export report</button><button className="button primary" onClick={() => setShowModal(true)}><Plus size={17} /> New programme</button></div></div>
          <div className="demo-notice"><ShieldCheck size={16} /><span><strong>Demo workspace</strong> — All figures and records are illustrative. No real funds or beneficiary information are involved.</span><button onClick={() => setPage("About")}>Learn more <ExternalLink size={12} /></button></div>

          {page === "Overview" && <>
            <section className="stats-grid">
              <Stat icon={<Wallet />} label="Total programme funds" value="$39,200" trend="+12.8%" note="vs. previous month" tone="mint" />
              <Stat icon={<Users />} label="People supported" value="303" trend="+8.2%" note="across active programmes" tone="lavender" />
              <Stat icon={<ArrowUpRight />} label="Distributions completed" value="218" trend="+18.4%" note="of 303 planned" tone="peach" />
              <Stat icon={<Clock3 />} label="Awaiting disbursement" value="85" trend="28%" note="of planned distributions" tone="sky" />
            </section>
            <section className="content-grid">
              <div className="panel programmes-panel"><div className="panel-heading"><div><h2>Active programmes</h2><p>Track funding and programme progress</p></div><button className="text-link" onClick={() => setPage("Programmes")}>View all <ArrowUpRight size={14} /></button></div>
                <div className="programme-list">{programmes.map((p) => <div className="programme-row" key={p.code}><div className={`programme-icon ${p.color}`}><Landmark size={19} /></div><div className="programme-info"><div className="programme-title"><strong>{p.name}</strong><span className={p.state === "Active" ? "pill active-pill" : "pill warning-pill"}>{p.state}</span></div><div className="programme-meta"><span><MapPin size={12} /> {p.location}</span><span><Users size={12} /> {p.people} people</span></div><div className="progress-track"><div className={`progress-fill ${p.color}`} style={{ width: `${(p.raised / p.target) * 100}%` }} /></div><div className="progress-caption"><span>{money(p.raised)} raised</span><span>{Math.round((p.raised / p.target) * 100)}% of {money(p.target)}</span></div></div></div>)}</div>
              </div>
              <div className="panel distribution-summary"><div className="panel-heading"><div><h2>Distribution overview</h2><p>Planned support this cycle</p></div><button className="more-button" aria-label="More options"><MoreHorizontal size={19} /></button></div><div className="donut-wrap"><div className="donut"><div><strong>72%</strong><span>Completed</span></div></div></div><div className="legend"><div><span className="legend-dot done" />Completed <strong>218</strong></div><div><span className="legend-dot processing" />Processing <strong>34</strong></div><div><span className="legend-dot pending" />Pending <strong>51</strong></div></div><div className="summary-foot"><span>Total planned</span><strong>303 distributions</strong></div></div>
            </section>
            <section className="panel table-panel"><div className="panel-heading table-heading"><div><h2>Recent distributions</h2><p>Latest activity across your programmes</p></div><button className="text-link" onClick={() => setPage("Distributions")}>View all distributions <ArrowUpRight size={14} /></button></div><DistributionTable items={distributions.slice(0, 4)} onComplete={completeNext} /></section>
            <section className="bottom-note"><div className="note-icon"><ShieldCheck size={18} /></div><div><strong>Building trust through transparency</strong><p>AidLedger is designed to make every programme’s progress easier to understand and verify.</p></div><button onClick={() => setPage("About")}>How it works <ArrowUpRight size={14} /></button></section>
          </>}

          {page === "Programmes" && <section className="panel table-panel"><div className="panel-heading"><div><h2>All programmes</h2><p>Funding and delivery progress for each initiative</p></div></div><div className="programme-cards">{programmes.map((p) => <div className="programme-card" key={p.code}><div className={`programme-icon ${p.color}`}><Landmark /></div><span className={p.state === "Active" ? "pill active-pill" : "pill warning-pill"}>{p.state}</span><h3>{p.name}</h3><p><MapPin size={13} />{p.location}</p><div className="progress-track"><div className={`progress-fill ${p.color}`} style={{ width: `${p.raised / p.target * 100}%` }} /></div><div className="progress-caption"><span>{money(p.raised)} raised</span><span>{money(p.target)} goal</span></div><div className="card-foot"><span><Users size={14} /> {p.people} planned recipients</span><span>{p.code}</span></div></div>)}</div></section>}

          {page === "Distributions" && <section className="panel table-panel"><div className="panel-heading"><div><h2>Distribution records</h2><p>Review sample disbursements and their current status</p></div><button className="button secondary small-button" onClick={() => setFilter("All")}><SlidersHorizontal size={15} /> Reset filters</button></div><div className="table-tools"><div className="search-box"><Search size={16} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search records..." /></div><select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by status"><option>All</option><option>Completed</option><option>Processing</option><option>Pending</option></select><button className="button secondary small-button" onClick={() => alert("Filters are applied to the visible demo records.")}><Filter size={15} /> Filter</button></div><DistributionTable items={filtered} onComplete={completeNext} /></section>}

          {page === "Activity" && <section className="panel activity-panel"><div className="panel-heading"><div><h2>Recent activity</h2><p>A timeline of changes in this demo workspace</p></div></div>{["Distribution AL-2048 marked as completed","School Starter Kits programme updated","New distribution record AL-2047 created","Northern Food Support reached 73% of its target"].map((a, i) => <div className="activity-row" key={a}><div className="activity-dot">{i === 0 ? <Check size={14} /> : <Activity size={14} />}</div><div><strong>{a}</strong><p>{["Today, 10:42 AM","Yesterday, 3:18 PM","Yesterday, 11:06 AM","Dec 5, 2026"][i]} · Demo activity</p></div></div>)}</section>}

          {!["Overview", "Programmes", "Distributions", "Activity"].includes(page) && <section className="panel empty-panel"><div className="empty-icon"><ShieldCheck size={27} /></div><h2>{page}</h2><p>This section is part of the AidLedger product roadmap. The current prototype focuses on programme overview and distribution tracking.</p><button className="button primary" onClick={() => setPage("Overview")}>Back to overview</button></section>}
          <footer className="footer"><span>© 2026 AidLedger. Built for transparent impact.</span><span><span className="footer-dot" /> Demo data only <span className="footer-sep">·</span> Stellar integration planned</span></footer>
        </div>
      </main>

      {showModal && <div className="modal-backdrop" onClick={() => setShowModal(false)}><div className="modal" onClick={(e) => e.stopPropagation()}><div className="modal-head"><div><h2>Create a programme</h2><p>Add a draft programme to this demo workspace.</p></div><button className="icon-button" onClick={() => setShowModal(false)} aria-label="Close"><X size={19} /></button></div><form onSubmit={(e) => { e.preventDefault(); if (programmeName.trim()) { alert(`“${programmeName}” saved as a local demo draft. Full programme creation is planned.`); setProgrammeName(""); setProgrammeGoal(""); setShowModal(false); } }}><label>Programme name<input required value={programmeName} onChange={(e) => setProgrammeName(e.target.value)} placeholder="e.g. Community Health Kits" /></label><label>Funding goal (USD)<input required type="number" min="1" value={programmeGoal} onChange={(e) => setProgrammeGoal(e.target.value)} placeholder="e.g. 10000" /></label><div className="modal-note"><ShieldCheck size={15} /> This creates a local demo draft only. No funds are collected.</div><div className="modal-actions"><button type="button" className="button secondary" onClick={() => setShowModal(false)}>Cancel</button><button type="submit" className="button primary">Save draft <ArrowUpRight size={15} /></button></div></form></div></div>}
    </div>
  );
}

function Stat({ icon, label, value, trend, note, tone }: { icon: React.ReactNode; label: string; value: string; trend: string; note: string; tone: string }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-foot"><span className="trend"><ArrowUpRight size={13} />{trend}</span><span>{note}</span></div></div>;
}

function DistributionTable({ items, onComplete }: { items: Distribution[]; onComplete: (id: string) => void }) {
  return <div className="table-scroll"><table><thead><tr><th>REFERENCE</th><th>RECIPIENT / PROGRAMME</th><th>REGION</th><th>AMOUNT</th><th>DATE</th><th>STATUS</th><th></th></tr></thead><tbody>{items.map((item) => <tr key={item.id}><td className="ref-cell">{item.id}</td><td><strong>{item.recipient}</strong><small>{item.programme}</small></td><td>{item.region}</td><td className="amount-cell">{money(item.amount)}</td><td>{item.date}</td><td><span className={`status status-${item.status.toLowerCase()}`}><i />{item.status}</span></td><td>{item.status !== "Completed" && <button className="row-action" onClick={() => onComplete(item.id)} title="Mark completed in demo"><Check size={15} /></button>}</td></tr>)}</tbody></table>{items.length === 0 && <div className="no-results">No demo records match your search.</div>}</div>;
}
