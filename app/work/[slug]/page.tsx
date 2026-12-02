import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/site";
import { ReturnsFlow, MooveDemo } from "@/components/Demos";
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}))}
export default async function Case({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const p=projects.find(x=>x.slug===slug); if(!p) notFound();
  return(<main><div className="casehero" data-slug={p.slug} style={{backgroundColor:p.color,color:p.color==="var(--cobalt)"?"#fff":"var(--ink)",padding:"40px 0"}}><div className="wrap"><Link href="/">Back to home</Link><h1>{p.title}</h1><p>{p.kicker}</p></div></div>
  <div className="wrap" style={{paddingTop:40,paddingBottom:60}}>
    <h2>The problem</h2><p>{p.problem}</p><h2>My role</h2><p>{p.role}</p>
    <h2>Decisions I made</h2><ul>{p.decisions.map(d=><li key={d}>{d}</li>)}</ul>
    <h2>What shipped</h2><ul>{p.shipped.map(d=><li key={d}>{d}</li>)}</ul>
    {p.outcomes.length>0&&<><h2>Verified outcomes</h2><div className="grid">{p.outcomes.map(o=><div className="card" key={o.label}><h3>{o.value}</h3><p>{o.label}</p></div>)}</div></>}
    {slug==="moove-m360"&&<div className="card" style={{marginTop:30}}><h3>Sample data demo</h3><MooveDemo/></div>}
    {slug==="jumia-online-returns"&&<div className="card" style={{marginTop:30}}><h3>Illustrative journey</h3><ReturnsFlow/></div>}
  </div></main>);
}
