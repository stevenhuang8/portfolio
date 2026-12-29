"use client";

import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "FF15",
    emoji: "🍳",
    tagline: "Food & Fitness AI Coach",
    description:
      "Full-stack AI health platform with 9 specialized agents and 27 function-calling tools for cooking, nutrition tracking, and fitness. Turns meal photos into structured nutrition data with confidence scores, asks for confirmation before AI actions write to the database, and runs agents in parallel to cut latency by over 90%.",
    tags: ["Next.js 16", "AI SDK 7", "Claude", "Supabase", "RAG", "Multi-Agent"],
    accentColor: "#ff6b35",
    glowClass: "glow-orange",
    gradientClass: "gradient-green-orange",
    github: "https://github.com/stevenhuang8/FF15",
    live: "https://ff-15.vercel.app/login?ref=recruiter",
    video: "/FF15.mp4",
  },
  {
    title: "DegenGPT",
    emoji: "⚽",
    tagline: "AI Sports Betting Advisor",
    description:
      "Multi-agent sports analysis app that combines RAG over a vector database with real-time web data through Firecrawl MCP. An orchestrator routes questions to sport-specific agents, with streaming responses and execution tracing for each agent's steps.",
    tags: ["Next.js 16", "AI SDK 7", "Claude", "Vectorize", "MCP", "RAG"],
    accentColor: "#00d4ff",
    glowClass: "glow-blue",
    gradientClass: "gradient-blue-pink",
    github: "https://github.com/stevenhuang8/DegenGPT",
    live: "https://degen-gpt.vercel.app/",
  },
  {
    title: "The Predictorizer",
    emoji: "📈",
    tagline: "Economic Forecasting & ML",
    description:
      "ETL pipelines and ML models on 16 FRED/ALFRED series with 41 engineered features, data versioning, and walk-forward backtesting to prevent look-ahead bias. Compares ARIMA, ETS, and LightGBM; the Fed-decision classifier scored a 0.239 Brier score across 173 FOMC meetings vs. 0.331 for the persistence baseline.",
    tags: ["Python", "LightGBM", "scikit-learn", "PostgreSQL", "Next.js", "Backtesting"],
    accentColor: "#00ff87",
    glowClass: "glow-green",
    gradientClass: "gradient-yellow-green",
    github: "https://github.com/stevenhuang8/the_predictorizer",
  },
  {
    title: "podTok",
    emoji: "🎧",
    tagline: "Hands-Free Audio Feed for the Car",
    description:
      "An audio-only feed for driving. Podcasts are transcribed, cut into 3 to 15 minute segments at topic shifts with Claude, and ranked for each listener using pgvector embeddings. A React Native app steered by steering-wheel buttons and voice, backed by FastAPI services and ingestion workers.",
    tags: ["React Native", "FastAPI", "Python", "pgvector", "Claude API", "Redis"],
    accentColor: "#ff2d78",
    glowClass: "glow-pink",
    gradientClass: "gradient-blue-pink",
    github: "https://github.com/stevenhuang8/podTok",
  },
  {
    title: "Grind",
    emoji: "⚔️",
    tagline: "Job Search RPG",
    description:
      "A gamified job tracker that turns the job hunt into an RPG campaign. Supabase auth, a drag-and-drop Kanban board with optimistic updates, Claude-powered status reactions, and LaunchDarkly feature flags. A Chrome MV3 extension captures jobs in one click from LinkedIn, Greenhouse, Lever, and other ATS platforms.",
    tags: ["Next.js", "TypeScript", "Supabase", "Claude API", "Chrome Extension", "LaunchDarkly"],
    accentColor: "#dc2626",
    glowClass: "glow-red",
    gradientClass: "gradient-red-gold",
    github: "https://github.com/stevenhuang8/the_grind",
    live: "https://the-grinder.vercel.app/login?ref=recruiter",
  },
  {
    title: "Flaskr",
    emoji: "🎮",
    tagline: "Full-Stack CRUD Blog App",
    description:
      "A full-featured blog application built with Flask following the official tutorial. Includes user authentication, post creation/editing/deletion, SQLite database, and a clean templating system.",
    tags: ["Python", "Flask", "SQLite", "Jinja2", "CRUD", "Auth"],
    accentColor: "#ffd60a",
    glowClass: "glow-yellow",
    gradientClass: "gradient-yellow-green",
    github: "https://github.com/stevenhuang8/CRUD_Flask",
    live: "https://crud-flask-sljn.onrender.com/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 px-6 overflow-hidden">
      <div className="section-number">02</div>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-[var(--neon-green)] text-xs tracking-widest mb-2">{"// SELECTED WORK"}</p>
          <h2 className="text-4xl md:text-5xl font-black text-[var(--text-primary)]">
            Projects<span className="text-[var(--neon-orange)]">.</span>
          </h2>
          <p className="text-[var(--text-muted)] mt-3 max-w-xl">
            Hover the cards to flip and see details. Each project pairs AI with something I care about: sports, food, gaming, markets, and more.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-[var(--text-muted)] text-xs mt-10 tracking-wider"
        >
          MORE PROJECTS COMING SOON
          <span className="text-[var(--neon-green)] cursor-blink ml-1">_</span>
        </motion.p>
      </div>
    </section>
  );
}
