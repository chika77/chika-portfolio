import Image from "next/image";
import Link from "next/link";
import { site, projects, timeline, skills, certs, stats, summary, toolbox } from "@/content/site";
import { VisaPortal, VisaMatrix, CrossSell, DeviceScroll, MooveDemo, ReturnsFlow, Planner, NowPlaying } from "@/components/Demos";
import { Rotator, CopyEmail } from "@/components/Interactive";

const Ill = () => <span className="tag ill">Illustrative</span>;
const Prog = () => <span className="tag live"><span className="pulse" aria-hidden />In progress</span>;
const Head = ({ n, label, title, sub }: { n: string; label: string; title: React.ReactNode; sub?: React.ReactNode }) => (
  <div className="head" data-reveal>
    <p className="eyebrow"><span>{n}</span> {label}</p>
    <h2>{title}</h2>
    {sub && <p className="lead">{sub}</p>}
  </div>
);

const years = (d: string) => { const y = d.match(/\d{4}/g) ?? []; return /present/i.test(d) ? `${y[0]} – Now` : y[0] === y[1] ? y[0] : `${y[0]} – ${y[1]}`; };

const ticker = ["Wakanow", "✦ 90K+ downloads", "Accelerate Plus", "✦ 13 markets", "Moove", "✦ 50K orders a day", "Jumia", "✦ 3.1M Prime subscribers", "Web · Mobile · Smart TV", "✦ +25% watch time"];

export default function Home() {
  const links = Object.entries(site.links).filter(([, v]) => v);
  const [lead, ...rest] = projects;
  return (<>
    {/* HERO */}
    <header id="top" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="status"><span className="pulse" aria-hidden /> Currently: Senior PM at Wakanow</p>
          <h1>I turn messy operations into products people <em>actually</em> use.</h1>
          <p className="hero-sub">I’m Chika, a product manager in Lagos with 8+ years shipping <Rotator words={["streaming platforms", "mobility tools", "e-commerce flows", "travel products"]} />, including an operations platform used in 13 markets.</p>
          <div className="row">
            <a className="btn primary" href="#work">See my work <span aria-hidden>↘</span></a>
            {site.cv && <a className="btn ghost" href={site.cv} download>Download CV</a>}
          </div>
        </div>
        <div className="hero-photo">
          <div className="photo-frame">
            <Image src={site.photos.hero} alt="Chika Enudi smiling against a cobalt blue backdrop" width={1122} height={1402} priority />
          </div>
          <span className="sticker s1">0 → 1 launches</span>
          <span className="sticker s2">ops nerd ⚙︎</span>
          <span className="sticker s3">Lagos, NG ✦</span>
        </div>
      </div>
    </header>

    <div className="marquee" aria-label="Companies and highlights">
      <div className="marquee-track">{[...ticker, ...ticker].map((t, i) => <span key={i} aria-hidden={i >= ticker.length}>{t}</span>)}</div>
    </div>

    <section className="stats-sec"><div className="wrap stats" data-reveal>
      {stats.map(([a, b]) => <div key={b} className="stat spot"><b>{a}</b><span>{b}</span></div>)}
    </div></section>

    {/* WORK */}
    <section id="work"><div className="wrap">
      <Head n="01" label="Selected work" title={<>Things I’ve <em>shipped</em></>} sub="Three products, three industries. Each one with real numbers behind it." />
      <div className="bento">
        {[lead, ...rest].map((p, i) => (
          <Link key={p.slug} href={`/work/${p.slug}`} className={`proj spot ${i === 0 ? "big" : ""}`} data-slug={p.slug} style={{ ["--accent" as string]: p.color }} data-reveal>
            <div className="proj-top"><span className="mono dim">0{i + 1}</span><span className="tag">{p.kicker}</span></div>
            {i === 0 && <div className="proj-art" aria-hidden><i className="tv" /><i className="lap" /><i className="ph" /></div>}
            <h3>{p.title}</h3>
            <p>{p.preview}</p>
            <div className="chips">{p.outcomes.slice(0, i === 0 ? 4 : 2).map(o => <span key={o.label} className="chip"><b>{o.value}</b> {o.label.split(", ")[0]}</span>)}</div>
            <span className="more">Read case study <span aria-hidden>→</span></span>
          </Link>
        ))}
      </div>
    </div></section>

    {/* NOW */}
    <section id="now" className="alt"><div className="wrap">
      <Head n="02" label="/now" title={<>What I’m building <em>right now</em></>} sub="Live work at Wakanow. The demos use made-up data so you can poke at the ideas." />
      <div className="grid3">
        <article className="card spot" data-reveal><div><Prog /><Ill /></div><h3>Visa Portal + Admin Portal</h3><p>Two connected experiences: one helps travellers apply for visas, the other helps Wakanow’s team manage those applications.</p><VisaPortal /></article>
        <article className="card spot" data-reveal><div><Prog /><Ill /></div><h3>Visa Matrix</h3><p>Check whether you need a visa for a destination, based on the passport you hold.</p><VisaMatrix /><p className="mono dim small">Fictional passports, places and rules.</p></article>
        <article className="card spot" data-reveal><div><Prog /><Ill /></div><h3>Ecosystem cross-sell</h3><p>Where should Kalabash, Onburd and Nairabox show up in a Wakanow trip? The real decision: what to show, to whom, and when.</p><CrossSell /></article>
      </div>
    </div></section>

    {/* DEVICES */}
    <section><div className="wrap">
      <Head n="03" label="Accelerate Plus" title={<>One account, <em>three screens</em></>} sub={<><span className="only-desk">Scroll to move from laptop to phone to TV. Scroll up to go back.</span><span className="only-mob">The same account and library on laptop, phone and TV.</span></>} />
    </div><DeviceScroll /></section>

    <section><div className="wrap">
      <div className="grid2">
        <div className="card spot" data-reveal><p className="eyebrow"><span>demo</span> Moove M360 views</p><MooveDemo /></div>
        <div className="card spot" data-reveal><p className="eyebrow"><span>demo</span> Jumia return journey</p><ReturnsFlow /></div>
      </div>
    </div></section>

    {/* AI */}
    <section id="ai" className="alt"><div className="wrap ai-grid">
      <div>
        <Head n="04" label="How I use AI" title={<>Prototype first, <em>argue later</em></>} />
        <p data-reveal>I use AI to organise research, challenge assumptions and turn requirements into flows I can test. When a decision depends on how something behaves, I build a working prototype with tools like Claude and Cursor, add sample data, and try the edge cases: missing info, unexpected paths.</p>
        <p data-reveal>That gives design and engineering something concrete to react to before anyone commits to a build.</p>
        <div className="chips" data-reveal><span className="chip">Claude</span><span className="chip">Cursor</span><span className="chip">LLMs & AI agents</span><span className="chip">AI governance</span></div>
      </div>
      <div className="card term" data-reveal>
        <div className="term-bar"><i /><i /><i /><span>delivery-planner.tsx</span></div>
        <p>A demo inspired by my delivery-planning prototype. Fictional project. Delay one task and see what moves.</p>
        <Planner />
      </div>
    </div></section>

    {/* EXPERIENCE */}
    <section id="experience"><div className="wrap">
      <Head n="05" label="Experience" title={<>The <em>git log</em></>} sub={summary} />
      <ol className="log">
        {timeline.map((t, i) => (
          <li key={t.org + t.role} data-reveal>
            <span className="hash mono">{years(t.dates)}</span>
            <div className="log-body">
              <div className="log-top"><b>{t.role}</b> <span className="at">@ {t.org}</span></div>
              <p className="mono dim small">{t.dates} · {t.where}</p>
              <p>{t.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </div></section>

    {/* SKILLS */}
    <section className="alt"><div className="wrap">
      <Head n="06" label="Skills" title={<>Skills, <em>with receipts</em></>} />
      <div className="grid2">
        {skills.map(k => <div key={k.skill} className="card spot proof" data-reveal><h3>{k.skill}</h3><p>{k.proof}</p></div>)}
      </div>
      <div className="toolbox" data-reveal>
        {toolbox.map(g => <div key={g.group}><p className="eyebrow"><span>{"{"}</span>{g.group}<span>{"}"}</span></p><div className="chips">{g.items.map(x => <span className="chip" key={x}>{x}</span>)}</div></div>)}
      </div>
    </div></section>

    {/* ABOUT */}
    <section id="about"><div className="wrap about">
      <div className="about-photo" data-reveal>
        <Image src={site.photos.about} alt="Chika sitting on a ledge in a sunny garden courtyard" width={1200} height={1600} />
      </div>
      <div>
        <Head n="07" label="About" title={<>Hi, I’m <em>Chika</em> 👋</>} />
        <p data-reveal>I’ve worked for 13 years, the last 8 as a product manager, across streaming, mobility-fintech, e-commerce and now travel. I started in operations at Jumia, so I know how the back office really works and who it is built for.</p>
        <p data-reveal>I like products where several devices, teams or systems have to work together, and I like testing an idea in a prototype before anyone commits to building it.</p>
        <div className="card side-project spot" data-reveal><p className="eyebrow"><span>side quest</span> ACT NG <span className="tag live" style={{ marginLeft: 8, marginBottom: 0 }}><span className="pulse" aria-hidden />In progress</span></p><p>A civic accountability MVP I built with Next.js and Supabase to help connect Nigerian citizens with their government.</p></div>
        <h3 className="sub">Achievements unlocked</h3>
        <ul className="certs" data-reveal>{certs.map(c => { const i = c.lastIndexOf(", "); return <li key={c}><span>{c.slice(0, i)}</span><span className="mono dim">{c.slice(i + 2)}</span></li>; })}</ul>
        <p className="mono dim small">BSc Industrial Physics, University of Benin</p>
        <NowPlaying />
      </div>
    </div></section>

    {/* CONTACT */}
    <section id="contact" className="contact"><div className="wrap">
      <p className="eyebrow"><span>08</span> Contact</p>
      <h2 className="huge">Let’s build something <em>useful</em>.</h2>
      <p className="lead">I’m happy to talk about Product Management roles, 0-to-1 launches, or advising teams scaling across African and global markets.</p>
      {links.length ? <div className="row">
        {site.links.email && <a className="btn primary" href={`mailto:${site.links.email}`}>{site.links.email}</a>}
        {site.links.email && <CopyEmail email={site.links.email} />}
        {links.filter(([k]) => k !== "email").map(([k, v]) => <a className="btn ghost" key={k} href={v} target="_blank" rel="noreferrer">{k === "linkedin" ? "LinkedIn" : k === "github" ? "GitHub" : k} ↗</a>)}
      </div> : <p>Contact links will appear here.</p>}
    </div></section>
  </>);
}
