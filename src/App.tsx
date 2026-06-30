import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import {
  ArrowUpRight,
  Bot,
  Braces,
  Check,
  Cpu,
  ExternalLink,
  Github,
  Globe2,
  Layers3,
  Mail,
  Phone,
  Rocket,
  Store,
  TerminalSquare,
} from "lucide-react";
import * as THREE from "three";
import { agentCapabilities, projects, results, sceneImages, stackGroups, uiCopy, type Project } from "./data";

type Lang = keyof typeof uiCopy;

const categoryOrder = ["Flagship", "Systems", "AI"] as const;
const commercialIds = new Set(["grandmaster", "gotome", "shoq", "malina"]);

function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        setProgress(Math.min(1, window.scrollY / max));
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return progress;
}

function roundedRectShape(width: number, height: number, radius: number) {
  const x = -width / 2;
  const y = -height / 2;
  const shape = new THREE.Shape();
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.12, 8.2);

    const rig = new THREE.Group();
    scene.add(rig);

    const ambient = new THREE.AmbientLight("#b8eaff", 0.95);
    const key = new THREE.PointLight("#66dcff", 4.2, 18);
    key.position.set(-4.5, 3.2, 4.5);
    const warm = new THREE.PointLight("#ffb454", 3.1, 16);
    warm.position.set(4.2, -2.6, 3.2);
    scene.add(ambient, key, warm);

    const textureLoader = new THREE.TextureLoader();
    const frameMaterial = new THREE.MeshPhysicalMaterial({
      color: "#111318",
      roughness: 0.42,
      metalness: 0.72,
      clearcoat: 0.7,
      clearcoatRoughness: 0.24,
    });

    const accentMaterials = ["#23d5ff", "#ffb454", "#00d39e", "#ff7ab6"].map(
      (color) =>
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: 0.42,
          side: THREE.DoubleSide,
        }),
    );

    const addDevice = (src: string, index: number) => {
      const portrait = !src.includes("krishaai") && !src.includes("gotome") && !src.includes("malina");
      const width = portrait ? 1.08 : 2.3;
      const height = portrait ? 2.36 : 1.6;
      const group = new THREE.Group();
      const angle = (index / sceneImages.length) * Math.PI * 2;
      const radius = index % 3 === 0 ? 3.2 : 2.55;
      const y = (index - (sceneImages.length - 1) / 2) * 0.34;

      group.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius * 0.72);
      group.rotation.y = -angle + Math.PI / 2;
      group.rotation.x = (index % 2 ? -0.09 : 0.09);

      const backing = new THREE.Mesh(new THREE.ShapeGeometry(roundedRectShape(width + 0.18, height + 0.18, 0.13)), frameMaterial);
      backing.position.z = -0.035;
      const texture = textureLoader.load(src);
      texture.colorSpace = THREE.SRGBColorSpace;
      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(width, height),
        new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }),
      );
      screen.position.z = 0.018;

      const edge = new THREE.Mesh(
        new THREE.ShapeGeometry(roundedRectShape(width + 0.26, height + 0.26, 0.17)),
        accentMaterials[index % accentMaterials.length],
      );
      edge.position.z = -0.07;
      edge.scale.set(1.01, 1.01, 1);

      group.add(edge, backing, screen);
      rig.add(group);
    };

    sceneImages.forEach(addDevice);

    const railGeometry = new THREE.BufferGeometry();
    const points: THREE.Vector3[] = [];
    for (let i = 0; i < 150; i += 1) {
      const t = i / 149;
      const angle = t * Math.PI * 3.4;
      points.push(new THREE.Vector3(Math.cos(angle) * 3.15, (t - 0.5) * 4.2, Math.sin(angle) * 1.9));
    }
    railGeometry.setFromPoints(points);
    const rail = new THREE.Line(
      railGeometry,
      new THREE.LineBasicMaterial({ color: "#6ee7ff", transparent: true, opacity: 0.35 }),
    );
    rig.add(rail);

    const slabs = new THREE.Group();
    for (let i = 0; i < 18; i += 1) {
      const material = new THREE.MeshBasicMaterial({
        color: i % 2 ? "#24313a" : "#403b30",
        transparent: true,
        opacity: 0.32,
      });
      const slab = new THREE.Mesh(new THREE.BoxGeometry(0.9 + (i % 3) * 0.28, 0.018, 0.08), material);
      slab.position.set((i % 6) - 2.5, (Math.floor(i / 6) - 1) * 1.35, -1.9 - (i % 4) * 0.16);
      slab.rotation.z = (i - 8) * 0.04;
      slabs.add(slab);
    }
    rig.add(slabs);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      renderer.setSize(rect.width, rect.height, false);
      camera.aspect = rect.width / Math.max(1, rect.height);
      camera.updateProjectionMatrix();
    };

    let animationFrame = 0;
    const render = (time: number) => {
      const scrollMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scroll = Math.min(1, window.scrollY / scrollMax);
      const t = time * 0.001;
      rig.rotation.y = scroll * Math.PI * 1.15 + (reduceMotion ? 0 : Math.sin(t * 0.18) * 0.04);
      rig.rotation.x = -0.08 + scroll * 0.18;
      rig.position.y = scroll * -1.4 + (reduceMotion ? 0 : Math.sin(t * 0.25) * 0.05);
      slabs.rotation.y = -scroll * Math.PI * 0.5;
      camera.position.z = 8.4 - scroll * 1.6;
      renderer.render(scene, camera);
      animationFrame = requestAnimationFrame(render);
    };

    resize();
    render(0);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      renderer.dispose();
      railGeometry.dispose();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-scene" aria-hidden="true" />;
}

function LinkIcon({ label }: { label: string }) {
  const normalized = label.toLowerCase();
  if (normalized.includes("github")) return <Github size={16} />;
  if (normalized.includes("store") || normalized.includes("play")) return <Store size={16} />;
  if (normalized.includes("web")) return <Globe2 size={16} />;
  return <ExternalLink size={16} />;
}

function ProjectLinks({ project, openLabel }: { project: Project; openLabel: string }) {
  return (
    <div className="project-links" aria-label={`${project.name} links`}>
      {project.links.map((link) => (
        <a href={link.href} target="_blank" rel="noreferrer" key={link.href}>
          <LinkIcon label={link.label} />
          <span>{link.label || openLabel}</span>
        </a>
      ))}
    </div>
  );
}

function ProjectVisuals({ project }: { project: Project }) {
  return (
    <div className={`visual-stack visual-stack-${Math.min(project.images.length, 3)}`}>
      {project.images.map((image, index) => (
        <div className={`device-frame ${image.includes("krishaai") || image.includes("gotome") || image.includes("malina") ? "wide" : ""}`} key={image}>
          <img src={image} alt={`${project.name} screenshot ${index + 1}`} loading="lazy" />
        </div>
      ))}
    </div>
  );
}

function ProjectPanel({ project, lang }: { project: Project; lang: Lang }) {
  const copy = uiCopy[lang];
  const localized = lang === "ru" ? project.ru : project;
  const proof = lang === "ru" ? project.ru.proof : project.proof;

  return (
    <article className="project-panel" style={{ "--accent": project.accent } as CSSProperties}>
      <div className="project-copy">
        <div className="project-kicker">
          <span>{copy.liveLabel}</span>
          <span>{project.category}</span>
        </div>
        <h3>{project.name}</h3>
        <p className="project-headline">{localized.headline}</p>
        <p>{localized.summary}</p>
        <div className="project-detail">
          <strong>{copy.roleLabel}</strong>
          <span>{localized.role}</span>
        </div>
        <div className="proof-list" aria-label={copy.proofLabel}>
          {proof.map((item) => (
            <span key={item}>
              <Check size={14} />
              {item}
            </span>
          ))}
        </div>
        <div className="stack-strip" aria-label={copy.stackLabel}>
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <ProjectLinks project={project} openLabel={copy.open} />
      </div>
      <ProjectVisuals project={project} />
    </article>
  );
}

function CommercialTile({ project, lang }: { project: Project; lang: Lang }) {
  const localized = lang === "ru" ? project.ru : project;
  return (
    <article className="commercial-tile" style={{ "--accent": project.accent } as CSSProperties}>
      <div className="commercial-media">
        {project.images.map((image) => (
          <img src={image} alt={`${project.name} visual`} loading="lazy" key={image} />
        ))}
      </div>
      <div>
        <div className="tile-topline">
          <span>Live</span>
          <span>{project.category}</span>
        </div>
        <h3>{project.name}</h3>
        <p>{localized.headline}</p>
        <ProjectLinks project={project} openLabel={uiCopy[lang].open} />
      </div>
    </article>
  );
}

function LanguageToggle({ lang, setLang }: { lang: Lang; setLang: (lang: Lang) => void }) {
  return (
    <div className="language-toggle" aria-label="Language">
      {(["en", "ru"] as const).map((item) => (
        <button type="button" className={lang === item ? "active" : ""} onClick={() => setLang(item)} key={item}>
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function Header({ lang, setLang }: { lang: Lang; setLang: (lang: Lang) => void }) {
  const copy = uiCopy[lang];
  return (
    <header className="site-header">
      <a href="#top" className="brand-mark" aria-label="Rassul Kainazarov">
        RK
      </a>
      <nav aria-label="Main navigation">
        <a href="#work">{copy.navWork}</a>
        <a href="#stack">{copy.navStack}</a>
        <a href="#agents">{copy.navAgents}</a>
        <a href="#contact">{copy.navContact}</a>
      </nav>
      <LanguageToggle lang={lang} setLang={setLang} />
    </header>
  );
}

function Hero({ lang }: { lang: Lang }) {
  const copy = uiCopy[lang];
  return (
    <section className="hero" id="top">
      <HeroScene />
      <div className="hero-shade" />
      <div className="hero-content">
        <h1>{copy.heroTitle}</h1>
        <p className="hero-lead">{copy.heroLead}</p>
        <p className="hero-body">{copy.heroBody}</p>
        <div className="hero-actions">
          <a href="#work" className="button primary">
            <Layers3 size={18} />
            {copy.primaryCta}
          </a>
          <a href="#contact" className="button secondary">
            <Mail size={18} />
            {copy.secondaryCta}
          </a>
        </div>
      </div>
      <div className="hero-meta">
        <span>Flutter</span>
        <span>SwiftUI</span>
        <span>React</span>
        <span>AI</span>
        <span>MCP</span>
      </div>
    </section>
  );
}

function ResultsSection({ lang }: { lang: Lang }) {
  const labels =
    lang === "ru"
      ? [
          "live products в портфолио",
          "App Store Connect records managed",
          "Google Play apps accessible",
          "Vercel production surfaces shipped",
        ]
      : results.map((item) => item.label);

  return (
    <section className="results-section">
      <div className="section-heading compact">
        <Rocket size={22} />
        <div>
          <h2>{uiCopy[lang].resultsTitle}</h2>
          <p>{uiCopy[lang].resultsText}</p>
        </div>
      </div>
      <div className="result-grid">
        {results.map((item, index) => (
          <div className="result-item" key={item.value + item.label}>
            <strong>{item.value}</strong>
            <span>{labels[index]}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function WorkSection({ lang }: { lang: Lang }) {
  const copy = uiCopy[lang];
  const featured = projects.filter((project) => !commercialIds.has(project.id) && categoryOrder.includes(project.category as (typeof categoryOrder)[number]));
  const commercial = projects.filter((project) => commercialIds.has(project.id));

  return (
    <main id="work">
      <section className="showcase-section">
        <div className="section-heading">
          <Cpu size={24} />
          <div>
            <h2>{copy.flagshipTitle}</h2>
            <p>{copy.flagshipText}</p>
          </div>
        </div>
        <div className="project-list">
          {featured.map((project) => (
            <ProjectPanel project={project} lang={lang} key={project.id} />
          ))}
        </div>
      </section>

      <section className="commercial-section">
        <div className="section-heading">
          <Store size={24} />
          <div>
            <h2>{copy.commercialTitle}</h2>
            <p>{copy.commercialText}</p>
          </div>
        </div>
        <div className="commercial-grid">
          {commercial.map((project) => (
            <CommercialTile project={project} lang={lang} key={project.id} />
          ))}
        </div>
      </section>
    </main>
  );
}

function AgentsSection({ lang }: { lang: Lang }) {
  const copy = uiCopy[lang];
  const icons = [Bot, Braces, TerminalSquare, Rocket];

  return (
    <section className="agents-section" id="agents">
      <div className="section-heading">
        <Bot size={24} />
        <div>
          <h2>{copy.agentsTitle}</h2>
          <p>{copy.agentsText}</p>
        </div>
      </div>
      <div className="agents-grid">
        {agentCapabilities.map((item, index) => {
          const Icon = icons[index] ?? Bot;
          return (
            <article className="agent-card" key={item.title}>
              <Icon size={22} />
              <h3>{lang === "ru" ? item.ruTitle : item.title}</h3>
              <p>{lang === "ru" ? item.ruText : item.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function StackSection({ lang }: { lang: Lang }) {
  const copy = uiCopy[lang];
  const ruTitles: Record<string, string> = {
    Mobile: "Mobile",
    "AI & Data": "AI и данные",
    "Backend & Infra": "Backend и infra",
    Product: "Product",
  };

  return (
    <section className="stack-section" id="stack">
      <div className="section-heading">
        <Layers3 size={24} />
        <div>
          <h2>{copy.stackTitle}</h2>
          <p>{copy.stackText}</p>
        </div>
      </div>
      <div className="stack-grid">
        {stackGroups.map((group) => (
          <article className="stack-group" key={group.title}>
            <h3>{lang === "ru" ? ruTitles[group.title] : group.title}</h3>
            <div>
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ContactSection({ lang }: { lang: Lang }) {
  const copy = uiCopy[lang];
  return (
    <section className="contact-section" id="contact">
      <div>
        <h2>{copy.contactTitle}</h2>
        <p>{copy.contactText}</p>
      </div>
      <div className="contact-actions">
        <a href={`tel:${copy.phone.replace(/\D/g, "")}`} className="contact-link">
          <Phone size={19} />
          {copy.phone}
        </a>
        <a href={`mailto:${copy.email}`} className="contact-link">
          <Mail size={19} />
          {copy.email}
        </a>
        <a href="https://github.com/devqcf" target="_blank" rel="noreferrer" className="contact-link">
          <Github size={19} />
          GitHub
          <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const stored = window.localStorage.getItem("portfolio-lang");
    return stored === "ru" || stored === "en" ? stored : "en";
  });
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    window.localStorage.setItem("portfolio-lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const progressStyle = useMemo(
    () =>
      ({
        transform: `scaleX(${Math.max(0.04, scrollProgress)})`,
      }) as CSSProperties,
    [scrollProgress],
  );

  return (
    <>
      <div className="scroll-progress" style={progressStyle} />
      <Header lang={lang} setLang={setLang} />
      <Hero lang={lang} />
      <ResultsSection lang={lang} />
      <WorkSection lang={lang} />
      <AgentsSection lang={lang} />
      <StackSection lang={lang} />
      <ContactSection lang={lang} />
      <footer className="site-footer">
        <span>Rassul Kainazarov</span>
        <span>Mobile · AI · MCP · Release Engineering</span>
      </footer>
    </>
  );
}
