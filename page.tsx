"use client";

import { useMemo, useState } from "react";
import { Activity, BarChart3, Bookmark, Calculator, CircleDollarSign, Crosshair, Gauge, Menu, Search, ShieldCheck, Trophy, Wallet, X } from "lucide-react";

type Tab = "Overview" | "Research" | "Value Lab" | "Acca Lab" | "Bet Builder" | "Tracker";
type Bet = { id: number; label: string; sport: string; odds: number; stake: number; probability: number; status: "Pending" | "Won" | "Lost"; kind: "Cash" | "Free bet" };

const nav: { name: Tab; icon: typeof Activity }[] = [
  { name: "Overview", icon: BarChart3 }, { name: "Research", icon: Search },
  { name: "Value Lab", icon: Crosshair }, { name: "Acca Lab", icon: Calculator },
  { name: "Bet Builder", icon: Gauge }, { name: "Tracker", icon: Bookmark }
];

function money(n: number) { return `${n <  0 ? "-£" : "£"}${Math.abs(n).toFixed(2)}`; }
function num(v: string, fallback = 0) { const n = Number(v); return Number.isFinite(n) ? n : fallback; }

export default function Home() {
  const [tab, setTab] = useState<Tab>("Overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [odds, setOdds] = useState("2.00");
  const [prob, setProb] = useState("55");
  const [stake, setStake] = useState("10");
  const [freeBet, setFreeBet] = useState(false);
  const [legs, setLegs] = useState([{ odds: "1.80", p: "60" }, { odds: "1.70", p: "62" }]);
  const [builderOdds, setBuilderOdds] = useState("3.20");
  const [builderProb, setBuilderProb] = useState("34");
  const [bets, setBets] = useState<Bet[]>([]);
  const [label, setLabel] = useState("");
  const [sport, setSport] = useState("Football");
  const [researchSport, setResearchSport] = useState("Football");

  const o = Math.max(1.001, num(odds, 2));
  const p = Math.min(99.9, Math.max(0.1, num(prob, 55))) / 100;
  const s = Math.max(0, num(stake, 10));
  const implied = 1 / o;
  const fair = 1 / p;
  const ev = freeBet ? s * p * (o - 1) : s * (p * o - 1);
  const accaOdds = legs.reduce((a, l) => a * Math.max(1.001, num(l.odds, 1)), 1);
  const accaProb = legs.reduce((a, l) => a * Math.min(99.9, Math.max(.1, num(l.p, 50))) / 100, 1);
  const tracker = useMemo(() => {
    const settled = bets.filter(b => b.status !== "Pending");
    const won = settled.filter(b => b.status === "Won").length;
    const pnl = bets.reduce((sum, b) => sum + (b.status === "Won" ? (b.kind === "Free bet" ? b.stake * (b.odds - 1) : b.stake * (b.odds - 1)) : b.status === "Lost" ? -b.stake : 0), 0);
    return { settled: settled.length, won, pnl, hit: settled.length ? won / settled.length * 100 : 0, pending: bets.filter(b => b.status === "Pending").length };
  }, [bets]);

  function addBet() {
    if (!label.trim() || !Number.isFinite(num(odds)) || num(odds) <= 1) return;
    setBets(prev => [{ id: Date.now(), label: label.trim(), sport, odds: num(odds), stake: s, probability: p, status: "Pending", kind: freeBet ? "Free bet" : "Cash" }, ...prev]);
    setLabel("");
    setTab("Tracker");
  }
  function updateStatus(id: number, status: Bet["status"]) {
    setBets(prev => prev.map(b => b.id === id ? { ...b, status } : b));
  }
  function downloadCsv() {
    const rows = [["Selection","Sport","Odds","Stake","Probability","Status","Type"], ...bets.map(b => [b.label,b.sport,b.odds,b.stake,b.probability,b.status,b.kind])];
    const csv = rows.map(r => r.map(v => `"${String(v).replaceAll('"','""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a"); a.href = url; a.download = "betiq-tracker.csv"; a.click(); URL.revokeObjectURL(url);
  }
  function askResearch() {
    const q = `Research current ${researchSport} betting opportunities for today. Use verified current fixtures, team/player news, statistics and bookmaker prices. Compare prices, remove bookmaker margin where possible, distinguish market-implied probability from model probability, explain uncertainty and correlation, and return NO BET when evidence or price is insufficient. Do not invent odds, injuries, lineups or probabilities. Include sources and timestamps.`;
    window.open(`https://chatgpt.com/?q=${encodeURIComponent(q)}`, "_blank", "noopener,noreferrer");
  }

  return <main className="min-h-screen bg-ink text-white">
    <div className="glow" />
    <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
      <div className="brand"><div className="brand-mark">B</div><div><div className="brand-name">BET<span>IQ</span></div><div className="brand-sub">SPORTS INTELLIGENCE</div></div><button className="close-mobile" onClick={() => setMobileOpen(false)}><X size={18}/></button></div>
      <div className="nav-label">WORKSPACE</div>
      <nav>{nav.map(item => { const Icon = item.icon; return <button key={item.name} className={`nav-item ${tab === item.name ? "active" : ""}`} onClick={() => { setTab(item.name); setMobileOpen(false); }}><Icon size={18}/><span>{item.name}</span>{item.name === "Tracker" && bets.length > 0 && <small>{bets.length}</small>}</button>; })}</nav>
      <div className="sidebar-bottom"><div className="status-dot"/> <span>Analysis workspace</span><span className="version">v1.0</span></div>
    </aside>
    {mobileOpen && <button aria-label="Close menu" className="mobile-scrim" onClick={() => setMobileOpen(false)}/>}
    <section className="main-area">
      <header className="topbar"><button className="mobile-menu" onClick={() => setMobileOpen(true)}><Menu size={20}/></button><div className="crumb">BETIQ <span>/</span> {tab.toUpperCase()}</div><div className="top-right"><span className="live-dot"/> <span>PERSONAL WORKSPACE</span><div className="avatar">B</div></div></header>
      <div className="content">
        {tab === "Overview" && <>
          <div className="eyebrow"><span className="gold-line"/> YOUR EDGE STARTS WITH THE PROCESS</div>
          <div className="hero-row"><div><h1>Make every<br/><em>decision count.</em></h1><p className="hero-copy">A disciplined workspace for football and NBA research, price evaluation and performance tracking.</p></div><div className="hero-seal"><ShieldCheck size={29}/><span>DISCIPLINE<br/>OVER HYPE</span></div></div>
          <div className="stat-grid">
            <Stat icon={Wallet} label="TRACKED P/L" value={money(tracker.pnl)} note="Settled selections only"/>
            <Stat icon={Crosshair} label="HIT RATE" value={`${tracker.hit.toFixed(1)}%`} note={`${tracker.settled} settled selections`}/>
            <Stat icon={Activity} label="PENDING" value={String(tracker.pending)} note="Awaiting results"/>
            <Stat icon={Trophy} label="SELECTIONS" value={String(bets.length)} note="Your tracked bets"/>
          </div>
          <div className="section-head"><div><div className="eyebrow">YOUR WORKSPACE</div><h2>Research. Evaluate. Track.</h2></div><span className="section-tag">CORE TOOLS</span></div>
          <div className="tool-grid">
            <Tool icon={Search} title="AI Research" desc="Investigate today's football and NBA slate using current evidence." action="Open research" onClick={() => setTab("Research")}/>
            <Tool icon={Crosshair} title="Value Lab" desc="Compare your probability estimate against the bookmaker price." action="Evaluate a price" onClick={() => setTab("Value Lab")}/>
            <Tool icon={Calculator} title="Acca Lab" desc="Explore combined odds and a simple independence baseline." action="Build an acca" onClick={() => setTab("Acca Lab")}/>
            <Tool icon={Gauge} title="Bet Builder" desc="Stress-test an estimated joint probability against combined odds." action="Open builder" onClick={() => setTab("Bet Builder")}/>
          </div>
          <div className="notice"><ShieldCheck size={19}/><div><b>NO BET is a valid result.</b><span>BETIQ is built around evidence, price and uncertainty — not forcing a selection every day.</span></div></div>
        </>}
        {tab === "Research" && <><PageTitle eyebrow="MATCH INTELLIGENCE" title="Research desk" desc="Start a current research brief. The analysis must verify fixtures, prices and team news rather than guessing."/><div className="panel research-panel"><div className="panel-top"><span className="panel-kicker">NEW RESEARCH BRIEF</span><span className="pill">LIVE DATA NOT CONNECTED</span></div><label>SPORT</label><div className="segmented"><button className={researchSport === "Football" ? "selected" : ""} onClick={() => setResearchSport("Football")}>Football</button><button className={researchSport === "NBA" ? "selected" : ""} onClick={() => setResearchSport("NBA")}>NBA</button></div><div className="research-note"><ShieldCheck size={18}/><span>Research opens ChatGPT with a structured prompt. Current data must be independently verified; this prototype does not fetch live odds itself.</span></div><button className="gold-button" onClick={askResearch}>Launch research brief <span>↗</span></button></div><div className="two-col"><InfoCard title="What the brief checks" items={["Confirmed fixtures and start times","Current bookmaker prices and market margin","Recent performance and relevant statistics","Injuries, availability and likely minutes","Model uncertainty and correlation","Clear BET / WATCH / NO BET verdict"]}/><InfoCard title="Research rules" items={["Never invent a price or team-news update","Separate implied probability from model probability","Explain why a price offers value","Avoid unsupported accumulator probabilities","Timestamp sources and market checks"]}/></div></>}
        {tab === "Value Lab" && <><PageTitle eyebrow="PRICE DISCIPLINE" title="Value lab" desc="Enter decimal odds and your estimated probability to test whether the price may offer value."/><div className="calculator-layout"><div className="panel"><div className="panel-top"><span className="panel-kicker">SELECTION INPUTS</span><span className="pill">MANUAL ESTIMATE</span></div><Field label="SELECTION" value={label} onChange={setLabel} placeholder="e.g. Team to win / Player points over"/><div className="field-grid"><Field label="DECIMAL ODDS" value={odds} onChange={setOdds} placeholder="2.00"/><Field label="YOUR WIN PROBABILITY (%)" value={prob} onChange={setProb} placeholder="55"/></div><Field label="STAKE (£)" value={stake} onChange={setStake} placeholder="10"/><label className="toggle-row"><input type="checkbox" checked={freeBet} onChange={e => setFreeBet(e.target.checked)}/><span>Free bet (stake not returned)</span></label><button className="gold-button full" onClick={addBet}>Add selection to tracker <span>→</span></button></div><div className="panel result-panel"><span className="panel-kicker">PRICE ANALYSIS</span><div className="result-main"><span>Expected value</span><strong className={ev >= 0 ? "positive" : "negative"}>{money(ev)}</strong><small>On the entered stake, before any fees or special terms</small></div><ResultRow label="Implied probability" value={`${(implied*100).toFixed(2)}%`}/><ResultRow label="Your estimated probability" value={`${(p*100).toFixed(2)}%`}/><ResultRow label="Fair odds" value={fair.toFixed(2)}/><ResultRow label="Break-even probability" value={`${(implied*100).toFixed(2)}%`}/><div className={`verdict ${ev > 0 ? "good" : "caution"}`}>{ev > 0 ? "Potential value at your estimate" : "No positive expected value at your estimate"}</div><p className="fine-print">This is only as reliable as your probability estimate. It does not prove an edge. Account for bookmaker margin, model error and market movement.</p></div></div></>}
        {tab === "Acca Lab" && <><PageTitle eyebrow="COMBINATION ANALYSIS" title="Acca lab" desc="Calculate combined odds and a basic probability baseline. Independence is a strong assumption, especially for related selections."/><div className="panel"><div className="panel-top"><span className="panel-kicker">ACCUMULATOR LEGS</span><button className="text-button" onClick={() => setLegs([...legs, { odds: "1.80", p: "55" }])}>+ Add leg</button></div>{legs.map((leg,i) => <div className="leg-row" key={i}><span className="leg-number">{String(i+1).padStart(2,"0")}</span><div className="leg-fields"><Field label="DECIMAL ODDS" value={leg.odds} onChange={v => setLegs(legs.map((x,j)=>j===i?{...x,odds:v}:x))}/><Field label="EST. WIN PROBABILITY (%)" value={leg.p} onChange={v => setLegs(legs.map((x,j)=>j===i?{...x,p:v}:x))}/></div><button className="remove" onClick={() => setLegs(legs.filter((_,j)=>j!==i))} disabled={legs.length<=1}>×</button></div>)}<div className="acca-summary"><div><span>Combined odds</span><b>{accaOdds.toFixed(2)}</b></div><div><span>Independence baseline</span><b>{(accaProb*100).toFixed(2)}%</b></div><div><span>Baseline fair odds</span><b>{(1/accaProb).toFixed(2)}</b></div></div><div className="research-note"><ShieldCheck size={18}/><span>Do not multiply probabilities blindly. Same-game legs can be correlated; this calculator is a baseline, not a validated joint-probability model.</span></div></div></>}
        {tab === "Bet Builder" && <><PageTitle eyebrow="SAME-GAME MODELLING" title="Bet builder lab" desc="Use the bookmaker's combined price and your estimated joint probability — not separate leg probabilities multiplied without justification."/><div className="calculator-layout"><div className="panel"><span className="panel-kicker">BUILDER INPUTS</span><Field label="BUILDER DESCRIPTION" value={label} onChange={setLabel} placeholder="e.g. Home win + striker 1+ shot on target"/><div className="field-grid"><Field label="COMBINED DECIMAL ODDS" value={builderOdds} onChange={setBuilderOdds}/><Field label="EST. JOINT PROBABILITY (%)" value={builderProb} onChange={setBuilderProb}/></div><Field label="STAKE (£)" value={stake} onChange={setStake}/><p className="fine-print">Joint probability must be estimated for the complete combination. Do not derive it by multiplying legs unless independence is justified.</p></div><div className="panel result-panel"><span className="panel-kicker">BUILDER EVALUATION</span><div className="result-main"><span>Expected value (cash)</span><strong className={num(builderProb)/100*num(builderOdds)-1>=0?"positive":"negative"}>{money(s*(num(builderProb)/100*num(builderOdds)-1))}</strong></div><ResultRow label="Combined odds" value={num(builderOdds).toFixed(2)}/><ResultRow label="Estimated joint probability" value={`${num(builderProb).toFixed(1)}%`}/><ResultRow label="Fair combined odds" value={(100/Math.max(.1,num(builderProb))).toFixed(2)}/><ResultRow label="Break-even probability" value={`${(100/Math.max(1.001,num(builderOdds))).toFixed(2)}%`}/><div className="verdict caution">Model the whole builder, not just the individual legs.</div></div></div></>}
        {tab === "Tracker" && <><PageTitle eyebrow="PERFORMANCE RECORD" title="Bet tracker" desc="Record every selection, including losses. Results here are stored in this browser session only until cloud storage is connected."/><div className="stat-grid compact"><Stat icon={Trophy} label="SETTLED" value={String(tracker.settled)} note="Won or lost"/><Stat icon={Crosshair} label="HIT RATE" value={`${tracker.hit.toFixed(1)}%`} note="Settled selections"/><Stat icon={CircleDollarSign} label="TRACKED P/L" value={money(tracker.pnl)} note="Simple stake accounting"/><Stat icon={Activity} label="PENDING" value={String(tracker.pending)} note="Unsettled selections"/></div><div className="panel"><div className="panel-top"><span className="panel-kicker">SELECTION HISTORY</span><button className="text-button" onClick={downloadCsv} disabled={!bets.length}>Export CSV ↓</button></div>{bets.length===0?<div className="empty"><Bookmark size={25}/><b>No selections tracked yet</b><span>Add a selection from the Value Lab to start your record.</span><button className="outline-button" onClick={()=>setTab("Value Lab")}>Open Value Lab</button></div>:<div className="table-wrap"><table><thead><tr><th>SELECTION</th><th>ODDS</th><th>STAKE</th><th>TYPE</th><th>STATUS</th></tr></thead><tbody>{bets.map(b=><tr key={b.id}><td><b>{b.label}</b><small>{b.sport}</small></td><td>{b.odds.toFixed(2)}</td><td>{money(b.stake)}</td><td>{b.kind}</td><td><select value={b.status} onChange={e=>updateStatus(b.id,e.target.value as Bet["status"])}><option>Pending</option><option>Won</option><option>Lost</option></select></td></tr>)}</tbody></table></div>}</div></>}
        <footer><div className="footer-brand">BET<span>IQ</span></div><span>Built for disciplined analysis · Not a betting service</span><span>© 2026 BETIQ</span></footer>
      </div>
    </section>
  </main>;
}

function Stat({icon: Icon,label,value,note}:{icon:typeof Activity;label:string;value:string;note:string}) { return <div className="stat-card"><div className="stat-top"><Icon size={17}/><span>{label}</span></div><strong>{value}</strong><small>{note}</small></div>; }
function Tool({icon:Icon,title,desc,action,onClick}:{icon:typeof Activity;title:string;desc:string;action:string;onClick:()=>void}) { return <button className="tool-card" onClick={onClick}><div className="tool-icon"><Icon size={20}/></div><b>{title}</b><p>{desc}</p><span>{action} <i>↗</i></span></button>; }
function PageTitle({eyebrow,title,desc}:{eyebrow:string;title:string;desc:string}) { return <div className="page-title"><div className="eyebrow"><span className="gold-line"/> {eyebrow}</div><h1>{title}</h1><p>{desc}</p></div>; }
function Field({label,value,onChange,placeholder}:{label:string;value:string;onChange:(v:string)=>void;placeholder?:string}) { return <div className="field"><label>{label}</label><input value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} inputMode="decimal"/></div>; }
function ResultRow({label,value}:{label:string;value:string}) { return <div className="result-row"><span>{label}</span><b>{value}</b></div>; }
function InfoCard({title,items}:{title:string;items:string[]}) { return <div className="panel info-card"><b>{title}</b>{items.map(x=><div className="check-item" key={x}><span>✓</span>{x}</div>)}</div>; }
