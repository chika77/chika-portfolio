import Image from "next/image";
import Link from "next/link";
import { site, projects, timeline, skills, certs, stats } from "@/content/site";
import { VisaPortal, VisaMatrix, CrossSell, DeviceScroll, MooveDemo, ReturnsFlow, Planner, NowPlaying } from "@/components/Demos";

const Ill=()=><span className="tag ill">Illustrative</span>;
const Prog=()=><span className="tag">In progress</span>;
export default function Home(){
  const links=Object.entries(site.links).filter(([,v])=>v);
  return(<>
  <nav><div className="wrap"><a href="#top">Chika Enudi</a><a href="#work">Work</a><a href="#ai">How I Use AI</a><a href="#about">About</a><a href="#contact">Contact</a></div></nav>
  <header id="top" className="hero"><div className="wrap"><div>
    <p className="mono" style={{margin:"0 0 12px",color:"var(--lime)"}}>Senior Product Manager, Wakanow</p><h1>I’m Chika Enudi, a Product Manager in Lagos.</h1>
    <p>I led the launch of a streaming platform across web, mobile and TV and built tools for mobility and e-commerce operations. I now work on travel products at Wakanow and use AI to turn early ideas into working prototypes.</p>
    <div className="row"><a className="btn primary" href="#work">Explore my work</a>{site.cv&&<a className="btn" href={site.cv} download>Download CV</a>}</div></div>
    <Image src={site.photos.hero} alt="Chika Enudi smiling against a cobalt blue backdrop" width={1122} height={1402} priority/></div></header>
  <div className="strip"><div className="wrap">{stats.map(([a,b])=><div key={b}><b>{a}</b><span>{b}</span></div>)}</div></div>

  <section id="now"><div className="wrap"><h2>Now at Wakanow</h2>
    <div className="grid">
      <article className="card"><Prog/><Ill/><h3>Visa Portal and Admin Portal</h3><p>I’m working on two connected experiences. One helps travellers apply for visas. The other helps Wakanow’s internal team manage those applications.</p><VisaPortal/></article>
      <article className="card"><Prog/><Ill/><h3>Visa Matrix</h3><p>I’m working on a tool that helps travellers check whether they need a visa for their destination based on the passport they hold.</p><VisaMatrix/><p className="mono" style={{fontSize:".8rem"}}>Fictional passports, places and rules.</p></article>
      <article className="card"><Prog/><Ill/><h3>Wakanow Ecosystem Cross-Sell</h3><p>I’m exploring where Wakanow can introduce relevant offers from Kalabash, Onburd, and Nairabox during the travel journey. The product decision is what to show, to whom, and when.</p><CrossSell/></article>
    </div></div></section>

  <section id="work" className="dark"><div className="wrap"><h2>Selected work</h2>
    <div className="grid">{projects.map(p=><Link key={p.slug} className="proj" data-slug={p.slug} href={`/work/${p.slug}`} style={{backgroundColor:p.color,color:p.color==="var(--cobalt)"?"#fff":"var(--ink)"}}><span className="tag">{p.kicker}</span><h3>{p.title}</h3><p>{p.preview}</p></Link>)}</div></div></section>

  <section><div className="wrap"><h2>Accelerate Plus, across devices</h2><p>Scroll to move from laptop to phone to TV. Scroll up to go back.</p></div><DeviceScroll/></section>

  <section><div className="wrap"><h2>Two small demos</h2><div className="grid">
    <div className="card"><h3>Moove M360 views</h3><MooveDemo/></div>
    <div className="card"><h3>Jumia return journey</h3><ReturnsFlow/></div></div></div></section>

  <section id="ai"><div className="wrap"><h2>How I use AI</h2>
    <p>I use AI to organise research, challenge assumptions, and turn product requirements into flows I can test. When a decision depends on how something behaves, I use tools like Claude and Cursor to build a working prototype. I add sample data and test what happens when information is missing or a user takes an unexpected path. That gives design and engineering something concrete to react to before we commit to a build.</p>
    <div className="card"><h3>Delivery planner</h3><p>A demonstration inspired by my Careem delivery-planning prototype. Fictional project. Delay one task and see what moves.</p><Planner/></div></div></section>

  <section id="about"><div className="wrap about"><Image src={site.photos.about} alt="Chika sitting on a ledge in a sunny garden courtyard" width={1920} height={2560}/>
    <div><h2>About</h2>
    <p>I’ve worked for 13 years, the last 8 as a product manager, across streaming, mobility-fintech, e-commerce and now travel. I like products where several devices, teams or systems have to work together, and I like testing an idea in a prototype before anyone commits to building it.</p>
    <ul className="tl">{timeline.map(t=><li key={t.org}><b>{t.org}</b>, {t.role}<br/><span className="mono">{t.dates}</span></li>)}</ul>
    <h3>Skills, with proof</h3>{skills.map(k=><p key={k.skill}><b>{k.skill}.</b> {k.proof}</p>)}
    <h3>Certifications</h3><ul>{certs.map(c=><li key={c}>{c}</li>)}</ul><h3>Experiments</h3><p><b>ACT NG</b> is a civic accountability MVP I built with Next.js and Supabase to help connect Nigerian citizens with their government.</p>
    <NowPlaying/></div></div></section>

  <section id="contact" className="hero"><div className="wrap"><div><h2>Contact</h2>
    {links.length?<div className="row">{links.map(([k,v])=><a className="btn primary" key={k} href={k==="email"?`mailto:${v}`:v}>{k}</a>)}</div>:<p>Contact links will appear here.</p>}</div></div></section></>);
}
