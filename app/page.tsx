"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { WiiText, useMediaQuery } from "./_components/wii";

type SectionId = "summary" | "experience" | "projects" | "skills" | "contact";

const SECTIONS: { id: SectionId; label: string }[] = [
  { id: "summary",    label: "Summary"    },
  { id: "experience", label: "Experience" },
  { id: "projects",   label: "Projects"   },
  { id: "skills",     label: "Skills"     },
  { id: "contact",    label: "Contact"    },
];


/* ─── Hover content panels ─── */

const panelText: React.CSSProperties = { color: "#fff", fontFamily: "var(--font-wii)" };

function SummaryContent() {
  return (
    <div style={{ padding: "1.4rem 1.8rem", display: "flex", flexDirection: "column", gap: "0.9rem" }}>
      <p style={{ ...panelText, fontSize: "0.82rem", lineHeight: 1.65, opacity: 0.92 }}>
        Computer Engineering student at the University of Waterloo with experience in full-stack
        development, workflow automation, and embedded systems. Passionate about building interactive
        systems and polished user experiences.
      </p>
      <div>
        <p style={{ ...panelText, fontSize: "0.72rem", opacity: 0.55, marginBottom: "0.4rem", letterSpacing: "0.08em" }}>CURRENT FOCUS</p>
        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
          {["Full-stack web development", "Embedded systems & robotics", "UI/UX experimentation", "Workflow automation"].map(item => (
            <li key={item} style={{ ...panelText, fontSize: "0.78rem", opacity: 0.88, display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#7ee8f4", flexShrink: 0, display: "inline-block" }} />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.15)", paddingTop: "0.7rem" }}>
        <p style={{ ...panelText, fontSize: "0.75rem", opacity: 0.88 }}>University of Waterloo — BASc Computer Engineering</p>
        <p style={{ ...panelText, fontSize: "0.7rem", opacity: 0.5, marginTop: "0.2rem" }}>President&apos;s Scholarship of Distinction</p>
      </div>
    </div>
  );
}

function SkillsContent() {
  const cols = [
    { title: "Languages",   items: ["Java", "Python", "C / C++", "JavaScript"] },
    { title: "Frameworks",  items: ["React", "Next.js", "Node.js", "Tailwind", "Bootstrap"] },
    { title: "Tools",       items: ["Git", "npm", "MySQL", "STM32CubeIDE", "Arduino"] },
  ];

  const logos = [
    { icon: "java",      label: "Java"       },
    { icon: "py",        label: "Python"     },
    { icon: "cpp",       label: "C/C++"      },
    { icon: "js",        label: "JavaScript" },
    { icon: "react",     label: "React"      },
    { icon: "nextjs",    label: "Next.js"    },
    { icon: "nodejs",    label: "Node.js"    },
    { icon: "tailwind",  label: "Tailwind"   },
    { icon: "bootstrap", label: "Bootstrap"  },
    { icon: "git",       label: "Git"        },
    { icon: "mysql",     label: "MySQL"      },
    { icon: "arduino",   label: "Arduino"    },
  ];

  return (
    <div style={{ padding: "2rem 1.8rem 0.4rem", display: "flex", flexDirection: "column", gap: "1rem", height: "100%", justifyContent: "flex-start" }}>
      {/* Text columns */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem 1.5rem" }}>
        {cols.map(col => (
          <div key={col.title} style={{ flex: "1 1 80px", minWidth: 0 }}>
            <p style={{ ...panelText, fontSize: "0.68rem", opacity: 0.5, letterSpacing: "0.08em", marginBottom: "0.5rem" }}>{col.title.toUpperCase()}</p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.3rem" }}>
              {col.items.map(item => (
                <li key={item} style={{ ...panelText, fontSize: "0.78rem", opacity: 0.88, display: "flex", alignItems: "center", gap: "0.45rem" }}>
                  <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#7ee8f4", flexShrink: 0, display: "inline-block" }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Logo carousel */}
      <style>{`@keyframes logo-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      <div style={{ overflow: "hidden", width: "100%", marginTop: "1.5rem" }}>
        <div style={{
          display:       "flex",
          flexDirection: "row",
          flexWrap:      "nowrap",
          gap:           "1.4rem",
          width:         "max-content",
          alignItems:    "center",
          animation:     "logo-scroll 14s linear infinite",
        }}>
          {[...logos, ...logos].map((l, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={`https://skillicons.dev/icons?i=${l.icon}`}
              alt={l.label}
              width={54}
              height={54}
              style={{ display: "block", flexShrink: 0 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ContactContent() {
  return (
    <div style={{ padding: "1.4rem 1.8rem", display: "flex", flexDirection: "column", gap: "1rem", justifyContent: "center", height: "100%" }}>
      <p style={{ ...panelText, fontSize: "0.78rem", opacity: 0.6 }}>Feel free to reach out through any of the following.</p>
      {[
        { label: "Email",    value: "omarsaraj164@gmail.com" },
        { label: "LinkedIn", value: "linkedin.com/in/omar-saraj" },
        { label: "GitHub",   value: "github.com/1sarajoma" },
      ].map(({ label, value }) => (
        <div key={label} style={{ display: "flex", flexDirection: "column", gap: "0.15rem" }}>
          <p style={{ ...panelText, fontSize: "0.65rem", opacity: 0.45, letterSpacing: "0.08em" }}>{label.toUpperCase()}</p>
          <p style={{ ...panelText, fontSize: "0.82rem", opacity: 0.92 }}>{value}</p>
        </div>
      ))}
    </div>
  );
}

/* ─── Preview panels ─── */

function SummaryPreview() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 p-8 preview-content">
      <div className="w-28 h-28 rounded-full bg-gradient-to-br from-sky-200 to-blue-400 border-4 border-white shadow-xl flex items-center justify-center overflow-hidden">
        <svg viewBox="0 0 60 70" className="w-24 h-24 mt-4" fill="none">
          <circle cx="30" cy="20" r="13" fill="rgba(255,255,255,0.8)" />
          <ellipse cx="30" cy="57" rx="20" ry="16" fill="rgba(255,255,255,0.8)" />
        </svg>
      </div>
      <div className="w-36 h-3 bg-sky-200 rounded-full" />
      <div className="flex flex-col gap-2.5 w-full max-w-[220px]">
        <div className="h-2 bg-sky-100 rounded-full w-full" />
        <div className="h-2 bg-sky-100 rounded-full w-5/6 mx-auto" />
        <div className="h-2 bg-sky-100 rounded-full w-4/6 mx-auto" />
      </div>
      <div className="flex flex-wrap gap-2 justify-center mt-1">
        {["React", "TypeScript", "Node.js"].map((s) => (
          <span key={s} className="px-3 py-1 bg-sky-50 border border-sky-200 rounded-full text-xs font-bold text-sky-600">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

function ExperiencePreview() {
  return (
    <div className="flex flex-col justify-center h-full px-10 py-8 gap-0 preview-content">
      {[
        { titleW: "w-3/5", lines: ["w-4/5", "w-2/5"] },
        { titleW: "w-2/3", lines: ["w-3/4", "w-1/3"] },
        { titleW: "w-1/2", lines: ["w-2/3", "w-2/5"] },
      ].map((item, i, arr) => (
        <div key={i} className="flex gap-5 items-start">
          <div className="flex flex-col items-center pt-1 flex-shrink-0">
            <div className="w-3.5 h-3.5 rounded-full bg-sky-400 border-2 border-white shadow-md" />
            {i < arr.length - 1 && <div className="w-0.5 h-12 bg-sky-200 mt-1" />}
          </div>
          <div className="pb-5">
            <div className={`h-3 bg-sky-300 rounded-full ${item.titleW} mb-2.5`} />
            {item.lines.map((w, j) => (
              <div key={j} className={`h-2 bg-sky-100 rounded-full ${w} mb-2`} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ProjectsPreview() {
  return (
    <div className="grid grid-cols-2 gap-4 h-full p-5 preview-content">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="rounded-2xl bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-200 p-4 flex flex-col gap-2.5 shadow-sm">
          <div className="w-9 h-9 rounded-xl bg-sky-200 flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="rgb(8 145 178)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </div>
          <div className="h-2.5 bg-sky-200 rounded-full w-3/4" />
          <div className="h-1.5 bg-sky-100 rounded-full w-full" />
          <div className="h-1.5 bg-sky-100 rounded-full w-2/3" />
        </div>
      ))}
    </div>
  );
}

function ContactPreview() {
  return (
    <div className="flex flex-col items-center justify-center h-full px-8 py-8 gap-6 preview-content">
      <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-sky-300 to-blue-500 flex items-center justify-center shadow-lg">
        <svg viewBox="0 0 24 24" className="w-11 h-11" fill="none" stroke="white" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8" />
          <rect x="3" y="6" width="18" height="13" rx="2" />
        </svg>
      </div>
      <div className="flex flex-col gap-4 w-full max-w-[220px]">
        {["Email", "LinkedIn", "GitHub"].map((label) => (
          <div key={label} className="flex items-center gap-3.5">
            <div className="w-8 h-8 rounded-full bg-sky-200 flex-shrink-0" />
            <div className="flex flex-col gap-1.5 flex-1">
              <div className="h-2 bg-sky-200 rounded-full w-full" />
              <div className="h-1.5 bg-sky-100 rounded-full w-3/5" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const PREVIEW_MAP: Record<SectionId, React.ReactNode> = {
  summary:    <SummaryPreview />,
  experience: <ExperiencePreview />,
  projects:   <ProjectsPreview />,
  skills:     <ProjectsPreview />,
  contact:    <ContactPreview />,
};


/* ─── Layout constants ─── */

// The menu was designed on a ~2.185:1 viewport, which shows the blue band of the
// 1280×680 background video (rows ~2.8%–88.9%). Everything that lines up with the
// video lives inside a "stage" locked to that aspect ratio, so it stays aligned
// on any window shape. The video overflows the stage slightly; its white top and
// bottom margins blend into the white page background.
const STAGE_ASPECT   = 2.185;
const STAGE_DESIGN_W = 1920;        // width the pixel sizes below were tuned at
const VIDEO_SRC      = "/Video Object Remover-1778801829000.mp4";

const GITHUB_URL   = "https://github.com/1sarajoma";
const LINKEDIN_URL = "https://www.linkedin.com/in/omar-saraj-1993a433a/";

const GithubIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className="text-slate-700" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
  </svg>
);

const LinkedinIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className="text-slate-700" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const openExternal = (url: string) => window.open(url, "_blank", "noopener,noreferrer");

/* ─── Page ─── */

export default function Home() {
  // Side-by-side menu needs a reasonably large landscape window; otherwise use the stacked layout.
  const desktop = useMediaQuery("(min-width: 900px) and (min-height: 500px) and (min-aspect-ratio: 5/4)");

  return (
    <main className="relative w-screen overflow-hidden" style={{ height: "100dvh", background: "#fff" }}>
      {desktop === null ? null : desktop ? <DesktopHome /> : <MobileHome />}
    </main>
  );
}

/* ─── Desktop / tablet landscape ─── */

function DesktopHome() {
  const router = useRouter();
  const [hovered, setHovered] = useState<SectionId | null>(null);
  const [viewport, setViewport] = useState({ w: STAGE_DESIGN_W, h: STAGE_DESIGN_W / STAGE_ASPECT });

  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const stageW = Math.min(viewport.w, viewport.h * STAGE_ASPECT);
  // Text and fixed-size details shrink with the stage (never grow past the tuned size)
  const s = Math.min(1, Math.max(0.5, stageW / STAGE_DESIGN_W));
  const wide = viewport.w / viewport.h > STAGE_ASPECT + 0.01;

  const onSection = (id: SectionId) => {
    if (id === "experience") router.push("/experience");
    else if (id === "projects") router.push("/projects");
  };

  const tileStyle: React.CSSProperties = {
    position: "absolute",
    top:      "81.5%",
    width:    "20.4%",
    height:   "26.7%",
    zIndex:   20,
  };

  return (
    <>
      {/* Ultra-wide windows: blurred copy of the video fills the side bands */}
      {wide && (
        <video autoPlay muted loop playsInline aria-hidden
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: "blur(28px) brightness(0.95)", transform: "scale(1.15)" }}>
          <source src={VIDEO_SRC} type="video/mp4" />
        </video>
      )}

      <div style={{
        position:    "absolute",
        left:        "50%",
        top:         "50%",
        transform:   "translate(-50%, -50%)",
        width:       `min(100vw, calc(100dvh * ${STAGE_ASPECT}))`,
        aspectRatio: `${STAGE_ASPECT}`,
      }}>
        {/* ── Background video, positioned so its blue band fills the stage ── */}
        <video
          autoPlay
          muted
          loop
          playsInline
          // Nudged 0.4% wider than the stage to hide a dark column on the video's left edge
          // (clipped back to the stage width so it doesn't show over the ultra-wide side bands)
          style={{ position: "absolute", left: "-0.4%", top: "-3.23%", width: "100.8%", height: "116.1%", objectFit: "fill", zIndex: 0, clipPath: "inset(0 0.4%)" }}
        >
          <source src={VIDEO_SRC} type="video/mp4" />
        </video>

        {/* ── Left: big menu buttons ── */}
        <div className="absolute inset-0 z-10 flex" style={{ padding: 20 * s, gap: 16 * s }}>
          <div className="flex flex-col gap-1 justify-center min-h-0" style={{ width: "41%", marginLeft: "2.8%", marginTop: "2.5%" }}>
            {SECTIONS.map((sec) => (
              <button
                key={sec.id}
                className={`wii-button flex-none ${hovered === sec.id ? "highlighted" : ""}`}
                style={{ height: `calc((100% - ${36 * s}px) / 4 * 0.75)` }}
                onClick={() => { onSection(sec.id); if (sec.id !== "experience" && sec.id !== "projects") setHovered(sec.id); }}
                onMouseEnter={() => setHovered(sec.id)}
                onMouseLeave={() => setHovered(null)}
              >
                <span style={{ position: "relative", zIndex: 1 }}>
                  <WiiText text={sec.label} scale={1.3 * Math.max(s, 0.75)} />
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ── Dark overlay over the centre-right panel to suppress the globe ── */}
        <div style={{
          position:      "absolute",
          left:          "45.3%",
          top:           "13%",
          width:         "50%",
          height:        "52.5%",
          background:    "rgba(0, 0, 0, 0.7)",
          borderRadius:  `${2 * s}rem`,
          zIndex:        5,
          pointerEvents: "none",
        }} />

        {/* ── Name / info panel (content rendered at design size, then scaled) ── */}
        <div style={{ position: "absolute", left: "45.3%", top: "13%", width: "50%", height: "52.5%", zIndex: 15, overflow: "hidden" }}>
          <div style={{
            width:           `${100 / s}%`,
            height:          `${100 / s}%`,
            transform:       `scale(${s})`,
            transformOrigin: "top left",
            display:         "flex",
            flexDirection:   "column",
            justifyContent:  "center",
          }}>
            <PanelContent hovered={hovered} />
          </div>
        </div>

        {/* ── Icon tiles — pinned over the video's coloured icon boxes ── */}
        <button className="wii-icon-tile flex flex-col items-center justify-center gap-1" aria-label="GitHub"
          onClick={() => openExternal(GITHUB_URL)} style={{ ...tileStyle, left: "58.5%" }}>
          <span style={{ position: "relative", zIndex: 1 }}><GithubIcon size={80 * s} /></span>
        </button>
        <button className="wii-icon-tile flex flex-col items-center justify-center gap-1" aria-label="LinkedIn"
          onClick={() => openExternal(LINKEDIN_URL)} style={{ ...tileStyle, left: "82%" }}>
          <span style={{ position: "relative", zIndex: 1 }}><LinkedinIcon size={80 * s} /></span>
        </button>
      </div>
    </>
  );
}

function PanelContent({ hovered }: { hovered: SectionId | null }) {
  if (hovered === "summary" || hovered === "skills" || hovered === "contact") {
    return (
      <div style={{ width: "100%", height: "100%" }}>
        {hovered === "summary" && <SummaryContent />}
        {hovered === "skills"  && <SkillsContent />}
        {hovered === "contact" && <ContactContent />}
      </div>
    );
  }
  if (hovered) {
    return (
      <div style={{ textAlign: "center" }}>
        <WiiText text={SECTIONS.find(s => s.id === hovered)?.label ?? ""} scale={2.2} glyphFilter="none" />
        <p style={{ fontFamily: "var(--font-wii)", fontSize: "0.9rem", color: "#fff", marginTop: "0.6rem", opacity: 0.8 }}>
          {hovered === "experience"
            ? "Click on the Experience button to view my technical experience"
            : "Click on the Projects button to view projects I have worked on"}
        </p>
      </div>
    );
  }
  return (
    <div style={{ textAlign: "center" }}>
      <WiiText text="Omar Saraj" scale={2.7} glyphFilter="none" />
      <p style={{ fontFamily: "var(--font-wii)", fontSize: "1rem", color: "#fff", marginTop: "0.6rem", whiteSpace: "nowrap" }}>
        Computer Engineering student at the University of Waterloo
      </p>
    </div>
  );
}

/* ─── Phones / portrait: stacked layout ─── */

function MobileHome() {
  const router = useRouter();
  const [selected, setSelected] = useState<SectionId | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const onSection = (id: SectionId) => {
    if (id === "experience") { router.push("/experience"); return; }
    if (id === "projects")   { router.push("/projects");   return; }
    setSelected(cur => (cur === id ? null : id));
    panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <div className="absolute inset-0 overflow-y-auto overflow-x-hidden">
      {/* Background video, framed on the blue swirl */}
      <video
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
        className="fixed inset-0 w-full h-full object-cover"
        style={{ zIndex: 0, objectPosition: "28% 50%", transform: "scale(1.3)" }}
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>

      <div className="relative z-10 mx-auto flex flex-col justify-center"
        style={{ minHeight: "100%", maxWidth: 560, padding: "max(1rem, env(safe-area-inset-top)) 1rem max(1.2rem, env(safe-area-inset-bottom))", gap: "0.85rem" }}>

        {/* Info panel */}
        <div ref={panelRef} className="preview-content" key={selected ?? "name"} style={{
          background:   "rgba(0, 0, 0, 0.7)",
          borderRadius: "1.5rem",
          minHeight:    170,
          display:      "flex",
          flexDirection: "column",
          justifyContent: "center",
          scrollMarginTop: 16,
        }}>
          {selected === "summary" ? <SummaryContent />
            : selected === "skills" ? <SkillsContent />
            : selected === "contact" ? <ContactContent />
            : (
              <div style={{ textAlign: "center", padding: "1.6rem 1rem" }}>
                <WiiText text="Omar Saraj" scale={1.6} glyphFilter="none" />
                <p style={{ fontFamily: "var(--font-wii)", fontSize: "0.88rem", color: "#fff", marginTop: "0.6rem", lineHeight: 1.4 }}>
                  Computer Engineering student at the University of Waterloo
                </p>
              </div>
            )}
        </div>

        {/* Menu buttons */}
        <div className="flex flex-col" style={{ gap: "0.4rem" }}>
          {SECTIONS.map((sec) => (
            <button
              key={sec.id}
              className={`wii-button ${selected === sec.id ? "highlighted" : ""}`}
              style={{ height: 66 }}
              aria-pressed={sec.id === "experience" || sec.id === "projects" ? undefined : selected === sec.id}
              onClick={() => onSection(sec.id)}
            >
              <span style={{ position: "relative", zIndex: 1 }}>
                <WiiText text={sec.label} scale={1.05} />
              </span>
            </button>
          ))}
        </div>

        {/* Social tiles */}
        <div className="grid grid-cols-2" style={{ gap: "0.7rem" }}>
          <button className="wii-tile" aria-label="GitHub" onClick={() => openExternal(GITHUB_URL)}>
            <span style={{ position: "relative", zIndex: 1 }}><GithubIcon size={52} /></span>
          </button>
          <button className="wii-tile" aria-label="LinkedIn" onClick={() => openExternal(LINKEDIN_URL)}>
            <span style={{ position: "relative", zIndex: 1 }}><LinkedinIcon size={52} /></span>
          </button>
        </div>
      </div>
    </div>
  );
}
