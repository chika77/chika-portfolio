"use client";
import { useState } from "react";
import { MooveDemo, ReturnsFlow } from "@/components/Demos";

/* Visuals for the right-hand column of the case study pages.
   Anything marked "sample" or "illustrative" is a recreation, not real data. */

/* ── Accelerate Plus ── */
export function AccelerateAside() {
  return (<>
    <div className="devstack" aria-label="Accelerate Plus on laptop, TV and phone">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="ds-lap" src="/accelerate/laptop.jpg" alt="Accelerate Plus home screen on a laptop" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="ds-tv" src="/accelerate/tv.jpg" alt="Accelerate Plus on a smart TV" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="ds-ph" src="/accelerate/phone.jpg" alt="Accelerate Plus on a phone" />
    </div>
    <div className="card aside-card">
      <p className="eyebrow"><span>$</span> how viewers pay</p>
      <div className="pay">
        <div><b>SVOD</b><span>Subscription</span></div>
        <div><b>AVOD</b><span>Free with ads</span></div>
        <div><b>TVOD</b><span>Pay per view</span></div>
      </div>
      <p className="mono small dim" style={{ margin: "14px 0 0" }}>Priced by location in <b className="fg">NGN</b> and <b className="fg">USD</b>. DRM and geo-blocking on premium titles.</p>
    </div>
  </>);
}

type Status = "Draft" | "Scheduled" | "Live";
const titles: { t: string; kind: string; s: Status; when: string; model: string; regions: string }[] = [
  { t: "Title A", kind: "Film", s: "Live", when: "Live now", model: "SVOD", regions: "NG, GH, UK" },
  { t: "Title B · S1", kind: "Series", s: "Scheduled", when: "Fri 20:00 WAT", model: "SVOD + AVOD", regions: "Worldwide" },
  { t: "Title C", kind: "Event", s: "Scheduled", when: "Sat 18:00 WAT", model: "TVOD", regions: "NG only" },
  { t: "Title D", kind: "Film", s: "Draft", when: "Needs artwork", model: "AVOD", regions: "Not set" },
];
export function ContentScheduler() {
  const [i, setI] = useState(1); const x = titles[i];
  return (<div className="admin">
    <div className="term-bar"><i /><i /><i /><span>admin · content schedule (illustrative)</span></div>
    <div className="admin-in">
      <ul className="admin-list" role="listbox" aria-label="Titles">
        {titles.map((r, k) => <li key={r.t} role="option" aria-selected={k === i} tabIndex={0} onClick={() => setI(k)} onKeyDown={e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setI(k))}>
          <span>{r.t}<small>{r.kind}</small></span><em className={`st ${r.s.toLowerCase()}`}>{r.s}</em></li>)}
      </ul>
      <div className="admin-detail" aria-live="polite">
        <b>{x.t}</b>
        <div className="task"><span>Release</span><span>{x.when}</span></div>
        <div className="task"><span>Monetisation</span><span>{x.model}</span></div>
        <div className="task"><span>Available in</span><span>{x.regions}</span></div>
        <div className="task"><span>Devices</span><span>Web · Mobile · TV</span></div>
      </div>
    </div>
  </div>);
}

const metrics = {
  "Watch time": { unit: "min / viewer", d: [38, 41, 40, 44, 47, 49, 52, 55] },
  "Renewals": { unit: "% renewed", d: [61, 60, 63, 64, 66, 68, 69, 71] },
  "Buffering": { unit: "% sessions", d: [9, 8.6, 8, 7.1, 6.4, 6, 5.6, 5.4] },
} as const;
type M = keyof typeof metrics;
export function AnalyticsBoard() {
  const [m, setM] = useState<M>("Watch time"); const { unit, d } = metrics[m]; const max = Math.max(...d);
  return (<div className="admin">
    <div className="term-bar"><i /><i /><i /><span>analytics · weekly (sample data)</span></div>
    <div style={{ padding: 18 }}>
      <div className="row" role="tablist" style={{ marginTop: 0 }}>{(Object.keys(metrics) as M[]).map(k => <button role="tab" key={k} aria-selected={m === k} onClick={() => setM(k)}>{k}</button>)}</div>
      <p className="mono small dim" style={{ margin: "14px 0 6px" }}>{m}, {unit}, last 8 weeks</p>
      <div className="bars" role="img" aria-label={`${m} over 8 weeks: ${d.join(", ")} ${unit}`}>
        {d.map((v, k) => <div key={k} className="bar-w" title={`Week ${k + 1}: ${v} ${unit}`}><i style={{ height: `${(v / max) * 100}%` }} /><span>W{k + 1}</span></div>)}
      </div>
      <div className="result" style={{ marginTop: 12 }}>Latest: {d[d.length - 1]} {unit} ({d[d.length - 1] - d[0] > 0 ? "+" : ""}{+(d[d.length - 1] - d[0]).toFixed(1)} vs week 1)</div>
    </div>
  </div>);
}

/* ── Moove M360 ── */
export function MooveAside() {
  return (<>
    <div className="card aside-card"><p className="eyebrow"><span>demo</span> The M360 view</p><MooveDemo /></div>
    <div className="card aside-card">
      <p className="eyebrow"><span>⇄</span> what changed for ops teams</p>
      <div className="ba">
        <div><small>Before</small><p>Spreadsheets, manual checks, reports that took weeks.</p></div>
        <div><small>After</small><p>Automated pipelines and real-time dashboards for fleet, finance and location.</p></div>
      </div>
    </div>
    <div className="card aside-card scope">
      <div><b>13</b><span>markets</span></div><div><b>~10K</b><span>drivers</span></div><div><b>9</b><span>person squad</span></div>
    </div>
  </>);
}

/* ── Jumia Online Returns ── */
export function ReturnsAside() {
  return (<>
    <div className="card aside-card"><p className="eyebrow"><span>demo</span> The customer journey (illustrative)</p><ReturnsFlow /></div>
    <div className="card aside-card">
      <p className="eyebrow"><span>⇄</span> how a return starts</p>
      <div className="ba">
        <div><small>Before</small><ol className="mini"><li>Customer calls support</li><li>Agent asks for order and reason</li><li>Agent logs the return by hand</li></ol></div>
        <div><small>After</small><ol className="mini"><li>Customer opens order details</li><li>Picks the item and reason</li><li>Support gets a complete request</li></ol></div>
      </div>
    </div>
    <div className="card aside-card scope">
      <div><b>50K</b><span>orders a day, at peak</span></div><div><b>+20%</b><span>support productivity</span></div>
    </div>
  </>);
}
