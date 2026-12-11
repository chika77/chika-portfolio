"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

/* Live Lagos time in the nav. */
export function LagosClock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString("en-GB", { timeZone: "Africa/Lagos", hour: "2-digit", minute: "2-digit" }));
    f(); const id = setInterval(f, 15000); return () => clearInterval(id);
  }, []);
  return <span className="clock" suppressHydrationWarning>Lagos {t || "--:--"} WAT</span>;
}

/* Fades sections in as they scroll into view, and lights up cards under the cursor. */
export function Effects() {
  useEffect(() => {
    document.documentElement.classList.add("js");
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
    // This lives in the root layout and mounts once, so it must also pick up
    // [data-reveal] elements that appear later (e.g. after navigating back to the
    // home page client-side). Otherwise they stay at opacity 0 until a refresh.
    const watch = (root: ParentNode) => {
      if (root instanceof HTMLElement && root.matches("[data-reveal]:not(.in)")) io.observe(root);
      root.querySelectorAll<HTMLElement>("[data-reveal]:not(.in)").forEach(el => io.observe(el));
    };
    watch(document);
    const mo = new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n instanceof HTMLElement) watch(n); })));
    mo.observe(document.body, { childList: true, subtree: true });
    const move = (e: PointerEvent) => {
      const el = (e.target as HTMLElement)?.closest?.<HTMLElement>(".spot");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => { io.disconnect(); mo.disconnect(); window.removeEventListener("pointermove", move); };
  }, []);
  return null;
}

export function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  return (
    <button className="btn ghost" onClick={async () => { try { await navigator.clipboard.writeText(email); setDone(true); setTimeout(() => setDone(false), 1800); } catch { location.href = `mailto:${email}`; } }}>
      {done ? "Copied ✓" : "Copy email"}
    </button>
  );
}

/* Rotating word in the hero. */
export function Rotator({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => { const id = setInterval(() => setI(x => (x + 1) % words.length), 2200); return () => clearInterval(id); }, [words.length]);
  return <span className="rotator" aria-live="off"><span key={i} className="rot-word">{words[i]}</span></span>;
}

type Cmd = { label: string; hint: string; run: () => void };

/* ⌘K / Ctrl+K command palette: the geeky way to get around. */
export function CommandPalette({ email, cv, linkedin, work }: { email: string; cv: string; linkedin: string; work: { slug: string; title: string }[] }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const go = (hash: string) => () => { router.push("/" + hash); };
  const cmds: Cmd[] = [
    { label: "Selected work", hint: "section", run: go("#work") },
    { label: "Now at Wakanow", hint: "section", run: go("#now") },
    { label: "How I use AI", hint: "section", run: go("#ai") },
    { label: "Experience", hint: "section", run: go("#experience") },
    { label: "About me", hint: "section", run: go("#about") },
    ...work.map(w => ({ label: `Case study: ${w.title}`, hint: "page", run: () => router.push(`/work/${w.slug}`) })),
    { label: "Email Chika", hint: "contact", run: () => { location.href = `mailto:${email}`; } },
    ...(linkedin ? [{ label: "Open LinkedIn", hint: "link", run: () => { window.open(linkedin, "_blank"); } }] : []),
    ...(cv ? [{ label: "Download CV", hint: "file", run: () => { window.open(cv, "_blank"); } }] : []),
  ];
  const list = cmds.filter(c => c.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen(o => !o); }
      else if (e.key === "Escape") setOpen(false);
    };
    const openEv = () => setOpen(true);
    window.addEventListener("keydown", k); window.addEventListener("open-palette", openEv);
    return () => { window.removeEventListener("keydown", k); window.removeEventListener("open-palette", openEv); };
  }, []);
  useEffect(() => { if (open) { setQ(""); setSel(0); setTimeout(() => input.current?.focus(), 10); } }, [open]);

  if (!open) return null;
  const pick = (c?: Cmd) => { if (!c) return; setOpen(false); c.run(); };
  return (
    <div className="pal-bg" onClick={() => setOpen(false)}>
      <div className="pal" role="dialog" aria-modal="true" aria-label="Command menu" onClick={e => e.stopPropagation()}>
        <div className="pal-in"><span aria-hidden>›</span>
          <input ref={input} value={q} placeholder="Where to? Try “moove” or “cv”" aria-label="Search commands"
            onChange={e => { setQ(e.target.value); setSel(0); }}
            onKeyDown={e => {
              if (e.key === "ArrowDown") { e.preventDefault(); setSel(s => Math.min(s + 1, list.length - 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setSel(s => Math.max(s - 1, 0)); }
              if (e.key === "Enter") pick(list[sel]);
            }} />
          <kbd>esc</kbd></div>
        <ul role="listbox">
          {list.length === 0 && <li className="pal-empty">No matches. Even PMs can’t prioritise nothing.</li>}
          {list.map((c, i) => (
            <li key={c.label} role="option" aria-selected={i === sel} onMouseEnter={() => setSel(i)} onClick={() => pick(c)}>
              <span>{c.label}</span><small>{c.hint}</small>
            </li>))}
        </ul>
      </div>
    </div>
  );
}

export function PaletteButton() {
  return <button className="kbtn" onClick={() => window.dispatchEvent(new Event("open-palette"))} aria-label="⌘K: open command menu"><kbd>⌘</kbd><kbd>K</kbd></button>;
}

/* Light / dark switch. Dark is the default; the choice is remembered on this device. */
export function ThemeToggle() {
  const [light, setLight] = useState(false);
  useEffect(() => { setLight(document.documentElement.dataset.theme === "light"); }, []);
  const flip = () => {
    const next = !light; setLight(next);
    document.documentElement.dataset.theme = next ? "light" : "dark";
    try { localStorage.setItem("theme", next ? "light" : "dark"); } catch {}
  };
  return (
    <button className="theme-btn" onClick={flip} aria-label={light ? "Switch to dark theme" : "Switch to light theme"} title={light ? "Dark mode" : "Light mode"}>
      {light ? "☾" : "☀"}
    </button>
  );
}

/* Tap-to-open menu for phones. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close); return () => window.removeEventListener("keydown", close);
  }, [open]);
  const links = [["Work", "/#work"], ["Now", "/#now"], ["AI", "/#ai"], ["Experience", "/#experience"], ["About", "/#about"], ["Contact", "/#contact"]];
  return (<>
    <button className="menu-btn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mob-menu" onClick={() => setOpen(o => !o)}><i /><i /><i /></button>
    {open && <div id="mob-menu" className="mob-menu">
      {links.map(([l, h], i) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}<span>0{i + 1}</span></a>)}
    </div>}
  </>);
}
