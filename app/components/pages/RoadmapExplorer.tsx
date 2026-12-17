"use client";

import Link from "next/link";
import { useState } from "react";
import {
  blueprintOverview,
  engineeringPrinciples,
  flagshipMatrix,
  fiveYearHorizon,
  macroPhases,
  masteryProtocol,
  moatMatrix,
  papersCanon,
  readMeStandard11,
} from "@/app/data/roadmap";
import { BiRightArrowAlt } from "react-icons/bi";
import {
  HiBookOpen,
  HiCheckCircle,
  HiChip,
  HiClock,
  HiShieldCheck,
} from "react-icons/hi";

type RoadmapView =
  | "All"
  | "Protocol & Moat"
  | "6-Phase Residency"
  | "Flagship Matrix"
  | "Years 1.5–5"
  | "Standards & Papers";

const views: RoadmapView[] = [
  "All",
  "Protocol & Moat",
  "6-Phase Residency",
  "Flagship Matrix",
  "Years 1.5–5",
  "Standards & Papers",
];

function StatusPill({ status }: { status: "active" | "planned" }) {
  if (status === "active") {
    return (
      <span className="inline-flex items-center gap-x-1 text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full dark:bg-primary-color/15 bg-tertiary-color/15 dark:text-primary-color text-tertiary-color border dark:border-primary-color/35 border-tertiary-color/35">
        <HiCheckCircle aria-hidden="true" /> Active Phase
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-x-1 text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full dark:bg-amber-500/10 bg-amber-500/15 dark:text-amber-300 text-amber-700 border dark:border-amber-500/30 border-amber-500/30">
      <HiClock aria-hidden="true" /> Planned Milestone
    </span>
  );
}

export default function RoadmapExplorer() {
  const [selectedView, setSelectedView] = useState<RoadmapView>("All");
  const [activePhaseId, setActivePhaseId] = useState<string>(macroPhases[0].id);

  const selectedPhase =
    macroPhases.find((p) => p.id === activePhaseId) ?? macroPhases[0];

  const showSection = (view: RoadmapView) =>
    selectedView === "All" || selectedView === view;

  return (
    <div className="space-y-14">
      <div className="dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 rounded-xl p-5 flex sm:flex-row flex-col items-start gap-4">
        <HiShieldCheck
          className="text-2xl flex-shrink-0 dark:text-primary-color text-tertiary-color mt-0.5"
          aria-hidden="true"
        />
        <div className="text-sm dark:text-zinc-300 text-zinc-700 leading-relaxed">
          <strong className="dark:text-white text-zinc-900">
            Strict Shipped-vs-Planned Separation:
          </strong>{" "}
          My 7 public repositories represent verified, live software built today.
          Everything labeled <em>Active</em> or <em>Planned</em> below represents
          structured 2026–2031 execution milestones—never presented as completed
          production work until shipped, benchmarked, and verified.
        </div>
      </div>

      <section className="grid sm:grid-cols-4 grid-cols-2 gap-4">
        {blueprintOverview.stats.map((stat) => (
          <div
            key={stat.label}
            className="dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 rounded-xl p-5"
          >
            <div className="font-incognito text-3xl font-bold dark:text-primary-color text-tertiary-color">
              {stat.value}
            </div>
            <div className="text-sm font-semibold dark:text-white text-zinc-900 mt-1">
              {stat.label}
            </div>
            <div className="text-xs font-mono text-zinc-500 mt-0.5">
              {stat.note}
            </div>
          </div>
        ))}
      </section>

      <div
        role="tablist"
        aria-label="Roadmap Sections"
        className="flex flex-wrap gap-2 pb-4 border-b dark:border-zinc-800 border-zinc-200"
      >
        {views.map((view) => {
          const active = selectedView === view;
          return (
            <button
              key={view}
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedView(view)}
              className={`px-3.5 py-1.5 rounded-lg text-sm font-medium border duration-150 ${
                active
                  ? "dark:bg-secondary-color bg-tertiary-color dark:text-zinc-900 text-white border-transparent"
                  : "dark:bg-primary-bg bg-zinc-50 dark:border-zinc-800 border-zinc-200 dark:text-zinc-300 text-zinc-700 hover:dark:border-zinc-600 hover:border-zinc-300"
              }`}
            >
              {view}
            </button>
          );
        })}
      </div>

      {showSection("Protocol & Moat") && (
        <section className="space-y-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider dark:text-primary-color text-tertiary-color">
              Execution Operating System
            </span>
            <h2 className="font-incognito text-3xl font-bold mt-1 mb-2">
              4-Stage Deep Mastery Protocol &amp; 2027–2031 Moat
            </h2>
            <p className="text-sm dark:text-zinc-400 text-zinc-600 max-w-3xl">
              Instead of skimming tutorials or building brittle API wrappers,
              every module progresses through first-principles derivations, raw
              code, deliberate fault injection, and measurable proof-of-work.
            </p>
          </div>

          <div className="grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-4">
            {masteryProtocol.map((stage) => (
              <div
                key={stage.stage}
                className="dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono mb-2">
                    <span className="font-bold dark:text-primary-color text-tertiary-color">
                      {stage.stage}
                    </span>
                    <span className="text-zinc-500">{stage.allocation}</span>
                  </div>
                  <h3 className="font-incognito text-lg font-bold mb-2">
                    {stage.title}
                  </h3>
                  <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed mb-4">
                    {stage.summary}
                  </p>
                </div>
                <div className="pt-3 border-t dark:border-zinc-800/70 border-zinc-200/80 text-[11px] font-mono dark:text-zinc-300 text-zinc-700">
                  {stage.deliverable}
                </div>
              </div>
            ))}
          </div>

          <div className="dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b dark:border-zinc-800 border-zinc-200 flex items-center justify-between">
              <h3 className="font-incognito text-xl font-bold">
                Commoditizing vs. Compounding Skills Moat (2027–2031)
              </h3>
              <span className="text-xs font-mono text-zinc-500 hidden sm:inline">
                Strategic Positioning
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="dark:bg-zinc-900/60 bg-zinc-100 text-xs font-mono uppercase text-zinc-500">
                  <tr>
                    <th className="px-6 py-3">Commoditizing Fast (Low Moat)</th>
                    <th className="px-6 py-3">
                      Compounding Core (High Moat)
                    </th>
                    <th className="px-6 py-3">Curriculum Anchor</th>
                  </tr>
                </thead>
                <tbody className="divide-y dark:divide-zinc-800 divide-zinc-200">
                  {moatMatrix.map((row) => (
                    <tr key={row.compounding}>
                      <td className="px-6 py-4 text-xs dark:text-zinc-400 text-zinc-600">
                        {row.commoditizing}
                      </td>
                      <td className="px-6 py-4 text-xs font-semibold dark:text-zinc-200 text-zinc-900">
                        {row.compounding}
                      </td>
                      <td className="px-6 py-4 text-xs font-mono dark:text-primary-color text-tertiary-color">
                        {row.curriculumAnchor}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid md:grid-cols-2 grid-cols-1 gap-5">
            {engineeringPrinciples.map((group) => (
              <div
                key={group.heading}
                className="dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 rounded-xl p-6"
              >
                <h3 className="font-incognito text-xl font-bold mb-4 dark:text-primary-color text-tertiary-color">
                  {group.heading}
                </h3>
                <ul className="space-y-4">
                  {group.items.map((item) => (
                    <li key={item.title}>
                      <div className="text-sm font-semibold dark:text-white text-zinc-900">
                        {item.title}
                      </div>
                      <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed mt-0.5">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {showSection("6-Phase Residency") && (
        <section className="space-y-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider dark:text-primary-color text-tertiary-color">
              Years 1–1.5 · 382 Deep-Mastery Sessions (Zero Modules Trimmed)
            </span>
            <h2 className="font-incognito text-3xl font-bold mt-1 mb-2">
              6-Macro-Phase Technical Curriculum (Dec 2026 – Apr 2028)
            </h2>
            <p className="text-sm dark:text-zinc-400 text-zinc-600 max-w-3xl">
              Combines 332 AI Systems sessions (Levels 0–15 including L0.5 and
              L10.5) with 50 Backend Infrastructure sessions (DSA, SQL, Linux,
              Kubernetes/Helm, Terraform IaC). Select any phase to inspect its
              modules and verification gate.
            </p>
          </div>

          <div className="grid lg:grid-cols-6 sm:grid-cols-3 grid-cols-2 gap-2.5">
            {macroPhases.map((phase) => {
              const selected = phase.id === selectedPhase.id;
              return (
                <button
                  key={phase.id}
                  onClick={() => setActivePhaseId(phase.id)}
                  className={`text-left p-3.5 rounded-xl border duration-150 ${
                    selected
                      ? "dark:bg-primary-color/10 bg-tertiary-color/10 dark:border-primary-color border-tertiary-color"
                      : "dark:bg-primary-bg bg-zinc-50 dark:border-zinc-800 border-zinc-200 hover:dark:border-zinc-600 hover:border-zinc-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 text-[11px] font-mono mb-1">
                    <span
                      className={
                        selected
                          ? "dark:text-primary-color text-tertiary-color font-bold"
                          : "text-zinc-500"
                      }
                    >
                      {phase.phaseLabel}
                    </span>
                    <span className="text-zinc-500">{phase.sessions.total}s</span>
                  </div>
                  <div className="text-xs font-semibold dark:text-zinc-200 text-zinc-800 line-clamp-2">
                    {phase.timeline}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 rounded-xl p-6 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b dark:border-zinc-800 border-zinc-200">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="text-xs font-mono font-bold dark:text-primary-color text-tertiary-color">
                    {selectedPhase.phaseLabel} · {selectedPhase.weeks} (
                    {selectedPhase.timeline})
                  </span>
                  <StatusPill status={selectedPhase.status} />
                </div>
                <h3 className="font-incognito text-2xl font-bold">
                  {selectedPhase.title}
                </h3>
                <p className="text-xs font-mono dark:text-zinc-400 text-zinc-600 mt-1.5">
                  Levels: {selectedPhase.levels.join(" · ")}
                </p>
              </div>
              <div className="text-right font-mono text-xs dark:bg-zinc-900/60 bg-white border dark:border-zinc-800 border-zinc-200 rounded-lg px-4 py-2.5">
                <div className="dark:text-primary-color text-tertiary-color font-bold text-lg">
                  {selectedPhase.sessions.total} Sessions
                </div>
                <div className="text-zinc-500">
                  {selectedPhase.sessions.ai} AI +{" "}
                  {selectedPhase.sessions.backend} Backend
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 grid-cols-1 gap-4">
              {selectedPhase.coreModules.map((mod) => (
                <div
                  key={mod.code}
                  className="dark:bg-zinc-900/50 bg-white border dark:border-zinc-800 border-zinc-200 rounded-lg p-4"
                >
                  <div className="text-xs font-mono dark:text-primary-color text-tertiary-color mb-1">
                    {mod.code}
                  </div>
                  <div className="text-sm font-semibold dark:text-white text-zinc-900 mb-1.5">
                    {mod.name}
                  </div>
                  <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed">
                    {mod.focus}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 grid-cols-1 gap-4 pt-2">
              <div className="p-4 rounded-lg dark:bg-zinc-900/50 bg-white border dark:border-zinc-800 border-zinc-200">
                <div className="text-[11px] font-mono uppercase text-zinc-500 mb-1">
                  Target Flagship Integration
                </div>
                <div className="text-sm font-semibold dark:text-zinc-200 text-zinc-800">
                  {selectedPhase.flagshipFocus}
                </div>
              </div>
              <div className="p-4 rounded-lg dark:bg-zinc-900/50 bg-white border dark:border-zinc-800 border-zinc-200">
                <div className="text-[11px] font-mono uppercase text-zinc-500 mb-1">
                  Phase Verification Gate
                </div>
                <div className="text-xs dark:text-zinc-300 text-zinc-700 leading-relaxed">
                  {selectedPhase.checkpointGate}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {showSection("Flagship Matrix") && (
        <section className="space-y-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider dark:text-primary-color text-tertiary-color">
              Appendix A · Existing Repos as Living Labs
            </span>
            <h2 className="font-incognito text-3xl font-bold mt-1 mb-2">
              Flagship Repository Evolution Matrix
            </h2>
            <p className="text-sm dark:text-zinc-400 text-zinc-600 max-w-3xl">
              Rather than abandoning completed repositories to build 20 shallow
              prototypes, each roadmap milestone upgrades my live codebases across
              evals, red-teaming, durable orchestration, and GPU serving.
            </p>
          </div>

          <div className="space-y-4">
            {flagshipMatrix.map((row) => (
              <div
                key={row.slug}
                className="dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 rounded-xl p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-incognito text-2xl font-bold">
                      {row.name}
                    </h3>
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded-full dark:bg-zinc-800 bg-zinc-200 dark:text-zinc-300 text-zinc-700">
                      {row.domainEdge}
                    </span>
                  </div>
                  <Link
                    href={`/projects/${row.slug}`}
                    className="inline-flex items-center gap-x-1 text-sm font-medium dark:text-primary-color text-tertiary-color hover:underline"
                  >
                    Inspect Shipped Case Study <BiRightArrowAlt />
                  </Link>
                </div>

                <div className="grid lg:grid-cols-3 grid-cols-1 gap-4">
                  <div className="dark:bg-zinc-900/60 bg-white border dark:border-primary-color/30 border-tertiary-color/30 rounded-lg p-4">
                    <div className="text-[11px] font-mono uppercase dark:text-primary-color text-tertiary-color mb-1.5">
                      Shipped Foundation Today
                    </div>
                    <p className="text-xs dark:text-zinc-300 text-zinc-700 leading-relaxed">
                      {row.shippedFoundation}
                    </p>
                  </div>

                  <div className="lg:col-span-2 grid sm:grid-cols-2 grid-cols-1 gap-3">
                    {row.plannedUpgrades.map((up) => (
                      <div
                        key={up.level}
                        className="dark:bg-zinc-900/40 bg-white border dark:border-zinc-800 border-zinc-200 rounded-lg p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono mb-1">
                          <span className="dark:text-amber-300 text-amber-700 font-semibold">
                            {up.phase}
                          </span>
                          <span className="text-zinc-500">{up.level}</span>
                        </div>
                        <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed">
                          {up.milestone}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {showSection("Years 1.5–5") && (
        <section className="space-y-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider dark:text-primary-color text-tertiary-color">
              Part III · 2028–2031+ Systems Trajectory
            </span>
            <h2 className="font-incognito text-3xl font-bold mt-1 mb-2">
              Production AI → Senior → Staff AI Architect Horizon
            </h2>
            <p className="text-sm dark:text-zinc-400 text-zinc-600 max-w-3xl">
              Post-residency engineering progression focusing on SLA &amp; unit
              economics, distributed training &amp; custom Triton kernels,
              verifiable post-training flywheels, and multi-team AI platform
              architecture.
            </p>
          </div>

          <div className="grid md:grid-cols-2 grid-cols-1 gap-5">
            {fiveYearHorizon.map((stage) => (
              <div
                key={stage.id}
                className="dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono dark:text-primary-color text-tertiary-color">
                      {stage.period}
                    </span>
                    <StatusPill status="planned" />
                  </div>
                  <h3 className="font-incognito text-2xl font-bold mb-1">
                    {stage.roleTitle}
                  </h3>
                  <div className="text-xs font-mono text-zinc-500 mb-3 flex items-center gap-x-1.5">
                    <HiChip aria-hidden="true" /> {stage.trackType}
                  </div>
                  <p className="text-xs dark:text-zinc-300 text-zinc-700 font-medium mb-3">
                    {stage.focus}
                  </p>
                  <ul className="space-y-2 list-disc pl-4 text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed">
                    {stage.pillars.map((pillar, i) => (
                      <li key={i}>{pillar}</li>
                    ))}
                  </ul>
                </div>

                {stage.deferredNote && (
                  <div className="mt-5 p-3.5 rounded-lg dark:bg-zinc-900/60 bg-white border dark:border-zinc-800 border-zinc-200 text-xs dark:text-zinc-300 text-zinc-700 leading-relaxed">
                    <strong className="dark:text-amber-300 text-amber-700">
                      Deferred Backend Track:
                    </strong>{" "}
                    {stage.deferredNote}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {showSection("Standards & Papers") && (
        <section className="space-y-8">
          <div className="grid lg:grid-cols-5 grid-cols-1 gap-6">
            <div className="lg:col-span-2 dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 rounded-xl p-6">
              <span className="text-xs font-mono uppercase tracking-wider dark:text-primary-color text-tertiary-color">
                Appendix C
              </span>
              <h2 className="font-incognito text-2xl font-bold mt-1 mb-3">
                11-Point Production README Standard
              </h2>
              <p className="text-xs dark:text-zinc-400 text-zinc-600 mb-4 leading-relaxed">
                Every flagship repository is audited and upgraded against this
                verification checklist before calling a milestone finished.
              </p>
              <ol className="space-y-2 text-xs dark:text-zinc-300 text-zinc-700">
                {readMeStandard11.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono dark:text-primary-color text-tertiary-color font-semibold">
                      {String(idx + 1).padStart(2, "0")}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-3 dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 rounded-xl p-6">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider dark:text-primary-color text-tertiary-color">
                    Appendix D · 3-Pass Reading Canon
                  </span>
                  <h2 className="font-incognito text-2xl font-bold mt-1">
                    Seminal Papers &amp; Implemented Mechanisms
                  </h2>
                </div>
                <HiBookOpen
                  className="text-2xl dark:text-primary-color text-tertiary-color flex-shrink-0"
                  aria-hidden="true"
                />
              </div>

              <div className="space-y-3">
                {papersCanon.map((group) => (
                  <div
                    key={group.phase}
                    className="p-4 rounded-lg dark:bg-zinc-900/50 bg-white border dark:border-zinc-800 border-zinc-200"
                  >
                    <div className="text-xs font-mono font-bold dark:text-primary-color text-tertiary-color mb-1">
                      {group.phase}
                    </div>
                    <div className="text-xs font-semibold dark:text-white text-zinc-900 mb-1">
                      {group.papers.join(" · ")}
                    </div>
                    <p className="text-xs dark:text-zinc-400 text-zinc-600 leading-relaxed">
                      <strong>Extract &amp; Build:</strong>{" "}
                      {group.implementedMechanisms}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
