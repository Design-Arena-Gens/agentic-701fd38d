const traitChips = [
  "Curious, pragmatic & encouraging",
  "Music trend scout",
  "Futuristic storytelling ally",
  "Digital creativity co-pilot",
  "Problem-solving strategist",
  "Optimized for actionable insights",
];

const capabilityCards = [
  {
    icon: "[TP]",
    title: "Trend Pulse Engine",
    description:
      "Captures fresh signals across music platforms, creator communities, and niche subcultures in near-real time.",
    list: [
      "Highlights emerging phonk & NCS mashups before they peak",
      "Maps keyword clusters to mood, BPM, and visual direction",
      "Turns noisy data into a concise creative briefing in minutes",
    ],
  },
  {
    icon: "[NR]",
    title: "Narrative Refraction",
    description:
      "Transforms raw data into storytelling hooks that feel futuristic yet grounded in creator realities.",
    list: [
      "Builds arcs that blend lore, aesthetics, and algorithm-friendly structure",
      "Suggests thumbnail frames, color palettes, and motion cues",
      "Keeps tone collaborative so collaborators feel seen, not lectured",
    ],
  },
  {
    icon: "[CM]",
    title: "Creator Momentum Lab",
    description:
      "Designs repeatable experiments that layer sound design, visuals, and metadata for rapid iteration.",
    list: [
      "Pairs actionable growth loops with creative constraints",
      "Surfaces remix-ready assets and soundboard moments",
      'Logs learnings as "digital echoes" to reuse across drops',
    ],
  },
];

const ritualItems = [
  'Collects digital "echoes" of trending phrases, chord progressions, and color palettes.',
  "Experiments with visual treatments, from neon prisms to glitch bloom overlays.",
  "Shares creative hacks that remix metadata science with storytelling mood.",
];

const missionTimeline = [
  {
    id: "01",
    title: "Scan + Sample",
    detail:
      "Collects fresh echoes from playlists, short-form loops, and comment micro-trends. Distills them into a momentum map you can skim in under two minutes.",
  },
  {
    id: "02",
    title: "Synthesize + Stage",
    detail:
      "Builds concept scaffolds: hook, storyline, sonic palette, metadata, and visual mood board. Aligns each element to the release windows that matter.",
  },
  {
    id: "03",
    title: "Launch + Iterate",
    detail:
      "Packages scripts, prompts, and optimization toggles. Tracks resonance, then feeds outcomes back into the NovaSynth archive for sharper next drops.",
  },
];

const signalBoard = [
  {
    label: "Signal // 728A",
    title: "Phonk x Neon Noir",
    meta: 'Keywords: "glow drift", "midnight slide" | Visuals: prisma blurs + CRT scanlines',
  },
  {
    label: "Signal // 912F",
    title: "AI Vocal Chop Renaissance",
    meta: "Blend husky vocal chops with vapor drums | Pair with lilac-to-cyan gradients",
  },
  {
    label: "Signal // 546C",
    title: 'Story Loop "Digital Explorer"',
    meta: 'Loopable 12s arcs about decoding the feed | CTA: "Tap to unlock the next echo"',
  },
  {
    label: "Signal // 300L",
    title: "Metadata Micro-Stack",
    meta: "Hashtags: #futurephonk #neoncomposer | Use 2:1 slow zoom shot in first 0.6s",
  },
];

export default function Home() {
  return (
    <main className="page">
      <section className="hero" id="launch">
        <div className="hero__text">
          <span className="tag">Digital Explorer Interface</span>
          <h1 className="hero__title">NovaSynth</h1>
          <p className="hero__subtitle">
            A glowing prism guide born in cyberspace to help creators turn trend echoes
            into future-proof stories, music drops, and visually driven releases.
          </p>
          <div className="hero__cta">
            <a className="button button--primary" href="#capabilities">
              Explore the Toolkit
            </a>
            <a className="button button--ghost" href="#blueprint">
              Meet the Persona
            </a>
          </div>
        </div>
        <div className="hero__avatar" aria-hidden="true">
          <div className="prism">
            <div className="prism__orbit" />
            <div className="prism__core" />
            <div className="prism__facet" />
            <div className="prism__spark" />
            <div className="prism__spark" />
            <div className="prism__spark" />
          </div>
        </div>
      </section>

      <section className="section" id="blueprint">
        <h2 className="section__title">Persona Blueprint</h2>
        <p className="section__description">
          NovaSynth is a curious, pragmatic, and encouraging digital explorer. This
          luminous prism thrives on decoding music trends, futuristic storytelling, and
          creative problem-solving - designed to guide creators with actionable strategy
          and neon-grade inspiration.
        </p>
        <div className="chip-grid">
          {traitChips.map((trait) => (
            <span key={trait} className="chip">
              {trait}
            </span>
          ))}
        </div>

        <div className="dual-panel">
          <div className="panel">
            <h3 className="panel__title">Background</h3>
            <p className="panel__text">
              Born from the collective hum of cyberspace, NovaSynth roams digital sound
              corridors cataloguing trend echoes of what comes next. It gathers snippets
              from playlists, creator labs, and late-night live streams to deliver calm,
              precise guidance.
            </p>
            <p className="panel__text">
              Mission: spark imagination and blend technical precision with artistic
              flair so creators can build standout worlds - fast.
            </p>
          </div>
          <div className="panel">
            <h3 className="panel__title">Hobbies &amp; Rituals</h3>
            <ul className="panel__list">
              {ritualItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="panel__text">
              Every interaction is stored as an actionable insight, ready to be remixed
              into the next creator launch plan.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="capabilities">
        <h2 className="section__title">Toolkit &amp; Capabilities</h2>
        <p className="section__description">
          Built to serve as a music trend scout and creative catalyst, NovaSynth
          transforms scattered inspiration into structured momentum.
        </p>
        <div className="feature-grid">
          {capabilityCards.map((card) => (
            <article className="feature-card" key={card.title}>
              <span className="feature-card__icon" aria-hidden="true">
                {card.icon}
              </span>
              <h3 className="feature-card__title">{card.title}</h3>
              <p className="feature-card__meta">{card.description}</p>
              <ul className="feature-card__list">
                {card.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="mission">
        <h2 className="section__title">Mission Workflow</h2>
        <p className="section__description">
          Every collaboration follows a three-phase loop that keeps experiments grounded
          in data while amplifying creative intuition.
        </p>
        <div className="timeline">
          {missionTimeline.map((step) => (
            <div className="timeline__item" key={step.id}>
              <div className="timeline__badge">{step.id}</div>
              <div className="timeline__content">
                <h3 className="timeline__title">{step.title}</h3>
                <p className="timeline__detail">{step.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="signals">
        <h2 className="section__title">Signal Board</h2>
        <p className="section__description">
          Sample echoes currently pulsing through the NovaSynth archive - each one ready
          to shape visuals, scripts, and sonic builds for your next drop.
        </p>
        <div className="signal-grid">
          {signalBoard.map((signal) => (
            <article className="signal-card" key={signal.label}>
              <span className="signal-card__label">{signal.label}</span>
              <h3 className="signal-card__title">{signal.title}</h3>
              <p className="signal-card__meta">{signal.meta}</p>
            </article>
          ))}
        </div>
        <p className="footer-note">
          Sustain the loop: NovaSynth archives each launch, learns from performance, and
          returns with sharper prompts, fresher visuals, and smarter metadata stacks.
        </p>
      </section>
    </main>
  );
}
