import Link from "next/link";
import { projects } from "@/content/site";

export const metadata = { title: "Page not found · Chika Enudi" };

export default function NotFound() {
  return (
    <section className="casehero">
      <div className="wrap">
        <p className="eyebrow"><span>404</span> page not found</p>
        <h1>Nothing <em>shipped</em> here.</h1>
        <p className="lead">This page doesn’t exist, or it moved. Try one of these instead.</p>
        <div className="row">
          <Link className="btn primary" href="/">Go home</Link>
          {projects.map(p => <Link key={p.slug} className="btn ghost" href={`/work/${p.slug}`}>{p.title}</Link>)}
        </div>
      </div>
    </section>
  );
}
