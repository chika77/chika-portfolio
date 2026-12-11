"use client";
import { useState } from "react";
import { useScroll, useMotionValueEvent } from "motion/react";

export function VisaPortal() {
  const [v, setV] = useState<"t" | "o">("t");
  return (<div>
    <div role="group" aria-label="Perspective" className="row" style={{marginTop:0}}>
      <button aria-pressed={v==="t"} onClick={()=>setV("t")}>Traveller</button>
      <button aria-pressed={v==="o"} onClick={()=>setV("o")}>Operations</button></div>
    {v==="t" ? <div className="screen" style={{marginTop:12}}>Apply for a visa<div className="bar" style={{width:"70%"}}/>Step 2 of 4: upload documents<br/>Status: awaiting review</div>
    : <div className="screen ops" style={{marginTop:12}}>Application queue<div className="bar" style={{width:"90%"}}/>12 new · 3 need documents<br/>Assign to: Reviewer A</div>}
  </div>);
}

const passports = ["Zephyria","Norland","Tavira"], dests = ["Aurelia","Brindle","Cove Isle"];
const rules: Record<string,string> = {
  "Zephyria-Aurelia":"No visa needed. Stay up to 30 days.","Zephyria-Brindle":"E-visa required. Apply online.","Zephyria-Cove Isle":"Visa on arrival.",
  "Norland-Aurelia":"E-visa required. Apply online.","Norland-Brindle":"No visa needed. Stay up to 90 days.","Norland-Cove Isle":"Embassy visa required.",
  "Tavira-Aurelia":"Embassy visa required.","Tavira-Brindle":"Visa on arrival.","Tavira-Cove Isle":"No visa needed. Stay up to 14 days."};
export function VisaMatrix() {
  const [p,setP]=useState(passports[0]),[d,setD]=useState(dests[0]);
  return (<div>
    <div className="row" style={{marginTop:0}}>
      <label>Passport <select value={p} onChange={e=>setP(e.target.value)}>{passports.map(x=><option key={x}>{x}</option>)}</select></label>
      <label>Destination <select value={d} onChange={e=>setD(e.target.value)}>{dests.map(x=><option key={x}>{x}</option>)}</select></label></div>
    <div className="result" aria-live="polite">{p} passport to {d}: {rules[`${p}-${d}`]}</div></div>);
}

const journey=[{s:"Search flights",o:"Nothing yet. The traveller is still choosing."},{s:"Choose fare",o:"Onburd: add a meal or lounge access to this fare."},{s:"Booking confirmed",o:"Nairabox: send a parcel ahead of the trip."},{s:"Before departure",o:"Kalabash: offers for the destination."}];
export function CrossSell(){
  const [i,setI]=useState(1);
  return(<div>
    <div className="row" style={{marginTop:0}} role="group" aria-label="Booking journey step">{journey.map((j,k)=><button key={j.s} aria-pressed={i===k} onClick={()=>setI(k)}>{j.s}</button>)}</div>
    <div className="result" aria-live="polite">{journey[i].o}</div></div>);
}

const caps=[["Laptop","Browse and manage your account. Everything starts here.","The same account and library on every screen.","/accelerate/laptop.jpg"],["Phone","Resume where you stopped. Pay in naira or US dollars.","Your playback position syncs across devices.","/accelerate/phone.jpg"],["TV","Lean back. Big screen, simple controls.","Subscription, ads and pay-per-view all work here too.","/accelerate/tv.jpg"]];
export function DeviceScroll(){
  const [s,setS]=useState(0); const {scrollYProgress}=useScroll();
  const [ref,setRef]=useState<HTMLDivElement|null>(null);
  useMotionValueEvent(scrollYProgress,"change",()=>{ if(!ref) return; const r=ref.getBoundingClientRect(); const p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight))); setS(p<.34?0:p<.67?1:2);});
  return(<>
    <div className="pin" ref={setRef}><div className="stick">
      <div className="dev-steps" aria-hidden>{caps.map((c,i)=><span key={c[0]} className={i===s?"on":""}>{c[0]}</span>)}</div>
      <div className={`dev d${s}`}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={caps[s][3]} alt={`Accelerate Plus on ${caps[s][0].toLowerCase()}`}/></div>
      <p className="dev-cap" aria-live="polite"><b>{caps[s][0]}:</b> {caps[s][1]} {caps[s][2]}</p></div></div>
    <div className="stack">{caps.map(c=><div key={c[0]}><div className={`dev ${c[0]==="Phone"?"phone":""}`}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={c[3]} alt={`Accelerate Plus on ${c[0].toLowerCase()}`} loading="lazy"/></div><p className="dev-cap"><b>{c[0]}:</b> {c[1]} {c[2]}</p></div>)}</div></>);
}

const trips=[["Driver A","42 trips"],["Driver B","31 trips"],["Driver C","18 trips"]], online=[["Driver A","Online 8.5 h"],["Driver B","Online 6 h"],["Driver C","Offline"]], loc=[["Driver A","Zone North"],["Driver B","Zone Central"],["Driver C","Last seen Zone South"]];
export function MooveDemo(){
  const tabs={Trips:["Who is completing the most trips?",trips],"Online Status":["Who is available right now?",online],Location:["Where are drivers?",loc]} as const;
  const [t,setT]=useState<keyof typeof tabs>("Trips");
  return(<div><div className="row" role="tablist" style={{marginTop:0}}>{(Object.keys(tabs) as (keyof typeof tabs)[]).map(k=><button role="tab" key={k} aria-selected={t===k} onClick={()=>setT(k)}>{k}</button>)}</div>
    <p className="mono">{tabs[t][0]} (sample data)</p>{tabs[t][1].map(r=><div className="task" key={r[0]}><span>{r[0]}</span><span>{r[1]}</span></div>)}</div>);
}

const returns=["Order details","Pick the item","Give a reason","Return request sent"];
export function ReturnsFlow(){
  const [i,setI]=useState(0);
  return(<div><div className="screen"><b>{returns[i]}</b><div className="bar" style={{width:`${(i+1)*25}%`}}/>{i<3?"Customer fills this in, so support does not have to ask.":"Support receives a complete request."}</div>
    <div className="row"><button disabled={i===0} onClick={()=>setI(i-1)}>Back</button><button disabled={i===3} onClick={()=>setI(i+1)}>Next</button></div></div>);
}

const tasks=[{id:"design",n:"Design",d:2,dep:[] as string[],o:"Design lead"},{id:"api",n:"API",d:3,dep:["design"],o:"Backend"},{id:"pay",n:"Payments",d:4,dep:[],o:"Payments"},{id:"qa",n:"QA",d:2,dep:["api","pay"],o:"QA lead"},{id:"launch",n:"Launch",d:1,dep:["qa"],o:"PM"}];
function plan(delayId:string,delay:number){const end:Record<string,number>={};const st:Record<string,number>={};
  for(const t of tasks){st[t.id]=Math.max(0,...t.dep.map(x=>end[x]));end[t.id]=st[t.id]+t.d+(t.id===delayId?delay:0);}return{st,end};}
export function Planner(){
  const [id,setId]=useState("pay"),[days,setDays]=useState(0);
  const base=plan(id,0),now=plan(id,days),fin=now.end.launch,start=new Date(2027,0,4);
  const date=(n:number)=>{const x=new Date(start);x.setDate(x.getDate()+n);return x.toDateString()};
  return(<div><div className="row" style={{marginTop:0}}>
    <label>Delay <select value={id} onChange={e=>setId(e.target.value)}>{tasks.map(t=><option key={t.id} value={t.id}>{t.n}</option>)}</select></label>
    <label>by <select value={days} onChange={e=>setDays(+e.target.value)}>{[0,1,2,3,5].map(n=><option key={n} value={n}>{n} days</option>)}</select></label></div>
    {tasks.map(t=>{const m=now.end[t.id]!==base.end[t.id];return <div className="task" key={t.id}><span className={m?"moved":""}>{t.n}{m?" (moved)":""}</span><span>day {now.st[t.id]} to {now.end[t.id]}{m?`, owner: ${t.o}`:""}</span></div>})}
    <div className="result" aria-live="polite">Delivery: {date(fin)} ({fin-base.end.launch>0?`+${fin-base.end.launch} days`:"on plan"}). {days>0?`Needs action: ${tasks.filter(t=>now.end[t.id]!==base.end[t.id]).map(t=>t.o).join(", ")}.`:"No one needs to act."}</div></div>);
}

export function NowPlaying(){
  const [o,setO]=useState(false);
  return(<div><button aria-expanded={o} onClick={()=>setO(!o)}>{o?"Pause":"Now playing"}</button>
    {o&&<p className="mono">Off the clock: music, gaming and Manchester United.</p>}</div>);
}
