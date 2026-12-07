import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/site";
import { AccelerateAside, MooveAside, ReturnsAside, ContentScheduler, AnalyticsBoard } from "@/components/CaseVisuals";

export function generateStaticParams() { return projects.map(p => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = projects.find(x => x.slug === slug);
  return { title: p ? `${p.title} · Chika Enudi` : "Chika Enudi" };
}

export default async function Case({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = projects.find(x => x.slug === slug); if (!p) notFound();
  const i = projects.indexOf(p), next = projects[(i + 1) % projects.length];
  const [roleTitle, ...roleRest] = p.role.split(". ");
  return (<>
    <header className="casehero" data-slug={p.slug} style={{ ["--accent" as string]: p.color }}>
      <div className="wrap">
        <Link href="/#work" className="back mono">← cd ..</Link>
        <p className="eyebrow"><span>case 0{i + 1}</span> {p.kicker}</p>
        <h1>{p.title}</h1>
        <p className="lead">{p.preview}</p>
        <dl className="meta">
          <div><dt>Role</dt><dd>{roleTitle.split(",")[0]}</dd></div>
          <div><dt>When</dt><dd>{roleTitle.split(",").slice(1).join(",").trim()}</dd></div>
          <div><dt>Scope</dt><dd>{roleRest.join(". ")}</dd></div>
        </dl>
      </div>
    </header>

    {p.outcomes.length > 0 && <section className="outcomes-sec"><div className="wrap">
      <p className="eyebrow"><span>→</span> Verified outcomes</p>
      <div className="outcomes">{p.outcomes.map(o => <div className="stat spot" key={o.label}><b>{o.value}</b><span>{o.label}</span></div>)}</div>
    </div></section>}

    <section><div className="wrap case-grid">
      <div className="case-body">
        <div className="case-block"><p className="eyebrow"><span>01</span> The problem</p><p className="big-p">{p.problem}</p></div>
        <div className="case-block"><p className="eyebrow"><span>02</span> Decisions I made</p><ol className="steps">{p.decisions.map(d => <li key={d}>{d}</li>)}</ol></div>
        <div className="case-block"><p className="eyebrow"><span>03</span> What shipped</p><ul className="shipped">{p.shipped.map(d => <li key={d}>{d}</li>)}</ul></div>
      </div>
      <aside className="case-aside" style={{ ["--accent" as string]: p.color }}>
        {slug === "accelerate-plus" && <AccelerateAside />}
        {slug === "moove-m360" && <MooveAside />}
        {slug === "jumia-online-returns" && <ReturnsAside />}
      </aside>
    </div></section>

    {p.tools && <section className="alt"><div className="wrap">
      <p className="eyebrow"><span>04</span> Behind the screens</p>
      <h2>The tools that <em>ran</em> the product</h2>
      <p className="lead">{p.tools.intro}</p>
      <div className="tools">
        {p.tools.items.map((t, k) => <div className="tool" key={t.name}>
          <div><h3>{t.name}</h3><p className="dim">{t.text}</p><ul className="shipped">{t.points.map(x => <li key={x}>{x}</li>)}</ul></div>
          {k === 0 ? <ContentScheduler /> : <AnalyticsBoard />}
        </div>)}
      </div>
    </div></section>}

    <section className="alt"><div className="wrap next">
      <p className="eyebrow"><span>next</span> Up next</p>
      <Link href={`/work/${next.slug}`} className="next-link">{next.title} <span aria-hidden>→</span></Link>
    </div></section>
  </>);
}
