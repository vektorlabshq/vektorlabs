/**
 * Featured Work data (Section 3).
 *
 * Live and GitHub URLs live here so they can be updated without touching the
 * section component. Screenshots live in /public/projects; if a file is not
 * present yet the section renders its blueprint fallback frame for that project.
 *
 * TravelTree and Inventra copy was checked against their GitHub READMEs
 * (features, auth, data and AI integrations) and the verified brief.
 */

export type ProjectCategory =
  | "Full-Stack & AI"
  | "Commerce & AI"
  | "Commerce & Booking"
  | "Frontend Based";

export type ProjectFilterId = "all" | "fullstack-ai" | "commerce-booking" | "frontend-systems";

export interface ProjectFilter {
  id: ProjectFilterId;
  label: string;
  /** Categories collected by this filter. Omitted for `all`, which matches everything. */
  categories?: readonly ProjectCategory[];
}

export interface Project {
  /** Stable slug for keys and future case-study links. */
  id: string;
  title: string;
  /** Visible tag — may be more specific than the filter bucket it appears under. */
  category: ProjectCategory;
  /** One-line, plain-English business outcome or problem solved — the card's lead copy. */
  outcome: string;
  /** Screenshot path under /public/projects, e.g. "/projects/travel-tree.png". */
  image: string;
  liveUrl: string;
  githubUrl: string;
  stack: readonly string[];
}

export const PROJECT_FILTERS: readonly ProjectFilter[] = [
  { id: "all", label: "All" },
  { id: "fullstack-ai", label: "Full-Stack & AI", categories: ["Full-Stack & AI"] },
  {
    id: "commerce-booking",
    label: "Commerce & Booking",
    categories: ["Commerce & AI", "Commerce & Booking"]
  },
  { id: "frontend-systems", label: "Frontend Systems", categories: ["Frontend Based"] }
];

export const PROJECTS: readonly Project[] = [
  {
    id: "ai-pather",
    title: "AI Pather",
    category: "Full-Stack & AI",
    outcome:
      "Turns career switchers into interview-ready candidates with AI roadmaps and mock interviews.",
    image: "/projects/aipather.png",
    liveUrl: "https://digital-life-lessons-flame.vercel.app/",
    githubUrl: "https://github.com/jubairalamdev/digital-life-lessons-a10/tree/master",
    stack: ["Next.js", "TypeScript", "Multi-Model AI"]
  },
  {
    id: "digital-life-lessons",
    title: "Digital Life Lessons",
    category: "Full-Stack & AI",
    outcome:
      "Gives communities a publishing home to share lessons, stories, and ideas.",
    image: "/projects/digital-life-lessons.png",
    liveUrl: "https://digital-life-lessons-flame.vercel.app/",
    githubUrl: "https://github.com/jubairalamdev/digital-life-lessons-a10/tree/master",
    stack: ["MongoDB", "Express.js", "React", "Node.js"]
  },
  {
    id: "paw-pals",
    title: "Paw Pals",
    category: "Commerce & Booking",
    outcome:
      "Connects pets with loving homes through simple listings and built-in adoption workflows.",
    image: "/projects/paw-pals.png",
    liveUrl: "https://paw-pals-a9.vercel.app/",
    githubUrl: "https://github.com/jubairalamdev/Paw-Pals-A9",
    stack: ["Next.js", "Express.js", "MongoDB", "Better Auth"]
  },
  {
    id: "cloud-read",
    title: "Cloud Read",
    category: "Frontend Based",
    outcome:
      "Gives readers a fast, distraction-free library to browse, save, and track books.",
    image: "/projects/cloud-read.png",
    liveUrl: "https://dev-board-react-by-jubair-alam.netlify.app/",
    githubUrl: "https://github.com/jubairalamdev/dev-board",
    stack: ["React", "Tailwind CSS", "Client State"]
  },
  {
    id: "inventra",
    title: "Inventra",
    category: "Commerce & AI",
    outcome:
      "Helps creators list, discover, and sell AI products with AI-written copy and smart recommendations.",
    image: "/projects/inventra.png",
    liveUrl: "https://inventra-tau-five.vercel.app",
    githubUrl: "https://github.com/jubairalamdev/inventra",
    stack: ["Next.js", "Express.js", "MongoDB", "Gemini AI"]
  },
  {
    id: "travel-tree",
    title: "TravelTree",
    category: "Commerce & Booking",
    outcome:
      "Lets travelers find and book tours while operators manage every trip from one dashboard.",
    image: "/projects/traveltree.png",
    liveUrl: "https://travel-tree.vercel.app",
    githubUrl: "https://github.com/jubairalamdev/travel-tree",
    stack: ["Next.js", "Express.js", "MongoDB", "Better Auth"]
  }
];

/** True when `project` belongs to the active filter bucket. */
export function matchesProjectFilter(project: Project, filterId: ProjectFilterId): boolean {
  if (filterId === "all") return true;
  const filter = PROJECT_FILTERS.find(entry => entry.id === filterId);
  return filter?.categories?.includes(project.category) ?? false;
}
