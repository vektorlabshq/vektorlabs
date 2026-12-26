"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button/Button";
import { SectionHeading } from "@/components/ui/SectionHeading/SectionHeading";
import {
  PROJECTS,
  PROJECT_FILTERS,
  matchesProjectFilter,
  type Project,
  type ProjectFilterId,
} from "@/data/projects";
import { cn } from "@/lib/utils";
import styles from "./FeaturedWorkSection.module.css";

const SECTION_HEADING = {
  text: "Shipped Systems & Growth-Ready Builds",
  lines: ["Shipped Systems &", "Growth-Ready Builds"],
} as const;

const CORNERS = ["tl", "tr", "bl", "br"] as const;

/** The "All" view shows a first row of three cards and reveals the rest on demand. */
const INITIAL_VISIBLE_COUNT = 3;

interface FeaturedWorkSectionProps {
  /** Project screenshot paths that exist under /public; anything else renders the fallback frame. */
  availableImages?: readonly string[];
}

function ArrowUpRightIcon() {
  return (
    <svg className={styles.liveIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M4.5 11.5 11.5 4.5M5.75 4.5h5.75v5.75" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg className={styles.moreIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M8 2.5v11M2.5 8h11" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg className={styles.ctaIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M2.5 8h11M9.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg className={styles.sourceIcon} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

/** Two-letter monogram for the fallback frame: "AP", "IN", "TT", "DL", "PP", "CR". */
function getMonogram(title: string) {
  const words = title
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .split(/\s+/)
    .filter(Boolean);
  const initials = words
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return initials.length === 2 ? initials : title.replace(/\s+/g, "").slice(0, 2).toUpperCase();
}

function ProjectPreview({ project, hasImage }: { project: Project; hasImage: boolean }) {
  const initials = getMonogram(project.title);

  return (
    <div className={styles.preview}>
      {hasImage ? (
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          sizes="(min-width: 1120px) 400px, (min-width: 720px) 46vw, 92vw"
          className={styles.previewImage}
        />
      ) : (
        /* Blueprint fallback until the screenshot is dropped into /public/projects. */
        <div className={styles.fallback} role="img" aria-label={`${project.title} preview pending`}>
          <span className={styles.fallbackMonogram} aria-hidden="true">
            {initials}
          </span>
          <span className={styles.fallbackCategory} aria-hidden="true">
            {project.category}
          </span>
          <span className={styles.fallbackNote} aria-hidden="true">
            Preview pending
          </span>
        </div>
      )}
    </div>
  );
}

/**
 * Featured Work (Section 3). Filterable proof grid: flush project cards with the
 * shared protruding "+" corner registration marks, a 16:10 screenshot frame (or
 * blueprint fallback), category tag, a one-line business outcome leading the
 * copy, secondary stack pills underneath, and Live Demo / Source links. Hover
 * only washes the card with the lighter Ice Cobalt tone.
 */
export function FeaturedWorkSection({ availableImages = [] }: FeaturedWorkSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterId>("all");
  const [showAll, setShowAll] = useState(false);
  const matchingProjects = PROJECTS.filter((project) => matchesProjectFilter(project, activeFilter));
  const isAllView = activeFilter === "all";
  const hiddenCount =
    isAllView && !showAll ? Math.max(0, matchingProjects.length - INITIAL_VISIBLE_COUNT) : 0;
  const visibleProjects =
    hiddenCount > 0 ? matchingProjects.slice(0, INITIAL_VISIBLE_COUNT) : matchingProjects;
  const activeFilterLabel =
    PROJECT_FILTERS.find((filter) => filter.id === activeFilter)?.label ?? "All";

  const selectFilter = (filterId: ProjectFilterId) => {
    setActiveFilter(filterId);
    setShowAll(false);
  };

  return (
    <section id="work" className={styles.section} aria-labelledby="work-title">
      <div className={`sectionwidth ${styles.inner}`}>
        <header className={styles.header}>
          <SectionHeading as="h2" id="work-title" heading={SECTION_HEADING} />
        </header>

        <div className={styles.filterBar} role="group" aria-label="Filter projects by category">
          {PROJECT_FILTERS.map((filter) => {
            const active = filter.id === activeFilter;
            return (
              <button
                key={filter.id}
                type="button"
                className={cn(styles.filter, active && styles.filterActive, "cursor-target")}
                aria-pressed={active}
                data-cursor-label={filter.id === "all" ? "Show all projects" : `Show ${filter.label}`}
                onClick={() => selectFilter(filter.id)}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <p className="sr-only" role="status">
          Showing {visibleProjects.length} of {PROJECTS.length} projects: {activeFilterLabel}
        </p>

        <ul id="work-grid" className={styles.grid}>
          {visibleProjects.map((project) => (
            <li key={project.id} className={styles.gridItem}>
              <article className={styles.card}>
                {CORNERS.map((corner) => (
                  <span
                    key={corner}
                    className={styles.crosshair}
                    data-corner={corner}
                    aria-hidden="true"
                  />
                ))}

                <ProjectPreview project={project} hasImage={availableImages.includes(project.image)} />

                <div className={styles.body}>
                  <span className={styles.tag}>{project.category}</span>
                  <h3 className={styles.title}>{project.title}</h3>
                  <p className={styles.outcome}>{project.outcome}</p>

                  <ul className={styles.stack} aria-label={`${project.title} tech stack`}>
                    {project.stack.map((tech) => (
                      <li key={tech} className={styles.stackPill}>
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className={styles.footer}>
                    <Button
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      cursorLabel="Open live demo"
                      className={styles.liveLink}
                    >
                      Live Demo
                      <ArrowUpRightIcon />
                    </Button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(styles.sourceLink, "cursor-target")}
                      data-cursor-label="View source code"
                      aria-label={`${project.title} source code on GitHub`}
                    >
                      <GithubIcon />
                      <span>Source</span>
                    </a>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {hiddenCount > 0 && (
          <div className={styles.more}>
            <button
              type="button"
              className={cn(styles.moreButton, "cursor-target")}
              data-cursor-label={`Show ${hiddenCount} more projects`}
              aria-controls="work-grid"
              onClick={() => setShowAll(true)}
            >
              <PlusIcon />
              <span>
                Show {hiddenCount} More {hiddenCount === 1 ? "Project" : "Projects"}
              </span>
            </button>
          </div>
        )}

        <div className={styles.cta}>
          <p className={styles.ctaText}>
            Want something built with this level of polish?{" "}
            <a href="#contact" className={cn(styles.ctaLink, "cursor-target")} data-cursor-label="Start a conversation">
              Let&rsquo;s talk through your idea.
              <ArrowRightIcon />
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
