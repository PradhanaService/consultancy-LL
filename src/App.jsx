import { useEffect, useState } from "react";
import leftHand from "./assets/left-hand.svg";
import rightHand from "./assets/right-hand.svg";

const services = [
  {
    title: "Growth Strategy",
    text: "We map sharper market entries, reposition brands, and create sustainable momentum for ambitious teams.",
  },
  {
    title: "Operational Clarity",
    text: "From delivery systems to stakeholder alignment, we simplify complexity and build resilient execution models.",
  },
  {
    title: "Transformation Design",
    text: "We connect leadership vision with measurable programs so change feels structured, human, and achievable.",
  },
];

const metrics = [
  { value: "90+", label: "engagements delivered" },
  { value: "14", label: "industry verticals served" },
  { value: "96%", label: "client renewal confidence" },
];

const process = [
  "Discover the friction slowing your next stage of growth.",
  "Design a practical roadmap with leadership-level clarity.",
  "Deliver with embedded support, measurable cadence, and trust.",
];

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      setScrollProgress(Math.min(scrollTop / maxScroll, 1));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const approachProgress = Math.min(scrollProgress * 1.45, 1);
  const translate = (1 - approachProgress) * 34;
  const handshakeGlow = Math.min(scrollProgress * 1.8, 1);
  const handshakeLock = Math.max(0, (approachProgress - 0.82) / 0.18);
  const shake = handshakeLock > 0
    ? Math.sin(scrollProgress * 90) * handshakeLock * 0.9
    : 0;
  const leftRotation = -7 + approachProgress * 6 + shake;
  const rightRotation = 7 - approachProgress * 6 - shake;
  const depthScale = 0.94 + handshakeGlow * 0.09;
  const leftX = Math.max(translate, 7.5) - handshakeLock * 1.8;
  const rightX = Math.max(translate, 7.5) - handshakeLock * 1.8;
  const leftY = handshakeLock * 0.6;
  const rightY = handshakeLock * 0.6;

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <div className="handshake-stage" aria-hidden="true">
        <div
          className="hand hand-left"
          style={{
            transform: `translate3d(-${leftX}%, ${leftY}%, 0) rotate(${leftRotation}deg) scale(${depthScale})`,
            opacity: 0.18 + handshakeGlow * 0.34,
          }}
        >
          <img src={leftHand} alt="" />
        </div>
        <div
          className="hand hand-right"
          style={{
            transform: `translate3d(${rightX}%, ${rightY}%, 0) rotate(${rightRotation}deg) scale(${depthScale})`,
            opacity: 0.18 + handshakeGlow * 0.34,
          }}
        >
          <img src={rightHand} alt="" />
        </div>
        <div
          className="handshake-pulse"
          style={{
            opacity: handshakeGlow,
            transform: `translate(-50%, -50%) scale(${0.7 + handshakeGlow * 0.45})`,
          }}
        />
      </div>

      <header className="relative z-10">
        <nav className="mx-auto flex w-[min(1120px,92vw)] items-center justify-between py-6">
          <div>
            <p className="font-display text-2xl font-semibold tracking-[0.18em] text-white/90 uppercase">
              Accord
            </p>
            <p className="text-xs tracking-[0.35em] text-white/55 uppercase">
              advisory studio
            </p>
          </div>
          <div className="hidden gap-8 text-sm text-white/75 md:flex">
            <a href="#services" className="transition hover:text-white">
              Services
            </a>
            <a href="#process" className="transition hover:text-white">
              Process
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main className="relative z-10">
        <section className="mx-auto grid min-h-[88vh] w-[min(1120px,92vw)] items-center gap-16 py-14 md:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-8">
            <span className="inline-flex rounded-full border border-white/15 bg-white/6 px-4 py-2 text-xs font-semibold tracking-[0.3em] text-[#f0c9aa] uppercase backdrop-blur">
              Strategy built on trust
            </span>
            <div className="space-y-6">
              <h1 className="max-w-3xl font-display text-5xl leading-none text-white sm:text-6xl lg:text-7xl">
                Consulting that moves people, plans, and partnerships forward.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-white/72 sm:text-xl">
                We help founders, institutions, and modern enterprises turn
                uncertainty into confident action with strategy, systems, and
                stakeholder alignment that actually sticks.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a href="#contact" className="cta-primary">
                Book a strategy call
              </a>
              <a href="#services" className="cta-secondary">
                Explore capabilities
              </a>
            </div>
          </div>

          <div className="hero-card">
            <p className="text-sm font-semibold tracking-[0.3em] text-[#f3c6a3] uppercase">
              Why clients stay
            </p>
            <div className="mt-8 space-y-5">
              {metrics.map((item) => (
                <div
                  key={item.label}
                  className="flex items-end justify-between border-b border-white/10 pb-5"
                >
                  <span className="text-4xl font-extrabold text-white">
                    {item.value}
                  </span>
                  <span className="max-w-[11rem] text-right text-sm leading-6 text-white/62">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-8 text-sm leading-7 text-white/68">
              The handshake in the background closes as visitors scroll, making
              trust and partnership part of the storytelling instead of a static
              decoration.
            </p>
          </div>
        </section>

        <section
          id="services"
          className="mx-auto w-[min(1120px,92vw)] py-16 sm:py-24"
        >
          <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-4">
              <p className="section-kicker">Capabilities</p>
              <h2 className="section-title">
                Advisory services designed to feel premium, clear, and deeply
                collaborative.
              </h2>
            </div>
            <p className="max-w-md text-base leading-7 text-white/68">
              Every engagement is tailored, but our operating principle stays
              the same: high-trust relationships create stronger execution.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service, index) => (
              <article
                key={service.title}
                className="service-card"
                style={{ animationDelay: `${index * 120}ms` }}
              >
                <span className="service-index">0{index + 1}</span>
                <h3 className="mt-8 text-2xl font-bold text-white">
                  {service.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-white/66">
                  {service.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="process"
          className="mx-auto grid w-[min(1120px,92vw)] gap-8 py-16 sm:py-24 lg:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="space-y-4">
            <p className="section-kicker">Process</p>
            <h2 className="section-title">
              A grounded delivery model that turns alignment into action.
            </h2>
            <p className="text-base leading-7 text-white/68">
              The experience is intentionally human. We combine executive
              thinking with workshop energy, practical roadmaps, and visible
              momentum from week one.
            </p>
          </div>

          <div className="grid gap-5">
            {process.map((step, index) => (
              <div key={step} className="process-row">
                <div className="process-badge">{index + 1}</div>
                <p className="text-lg leading-8 text-white/82">{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto w-[min(1120px,92vw)] py-16 sm:py-24">
          <div className="insight-panel">
            <div>
              <p className="section-kicker">Client Experience</p>
              <h2 className="section-title max-w-xl">
                Engaging visuals in the background, serious strategic value in
                the foreground.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-white/68">
              The page layers animation, glassmorphism, and warm editorial
              typography so the brand feels memorable without becoming noisy or
              distracting.
            </p>
          </div>
        </section>

        <section
          id="contact"
          className="mx-auto w-[min(1120px,92vw)] pb-20 pt-10 sm:pb-28"
        >
          <div className="contact-card">
            <div>
              <p className="section-kicker">Contact</p>
              <h2 className="font-display text-4xl text-white sm:text-5xl">
                Let&apos;s shape the next move together.
              </h2>
            </div>
            <form className="grid gap-4 md:grid-cols-2">
              <input className="field" type="text" placeholder="Your name" />
              <input className="field" type="email" placeholder="Work email" />
              <input className="field md:col-span-2" type="text" placeholder="Company or institution" />
              <textarea
                className="field min-h-36 md:col-span-2"
                placeholder="Tell us what you want to improve, launch, or transform."
              />
              <button type="button" className="cta-primary w-full md:w-fit">
                Start the conversation
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}
