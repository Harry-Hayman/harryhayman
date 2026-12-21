/*
 * The Work section: what Harry Hayman has made and is making, the
 * organizations around him and how they connect. One file, so a new project
 * is one new entry.
 *
 * Words live in work.copy.json (keyed by slug). Everything here is a fact:
 * a role, a state, a link, an image and the dates of the work itself. When a
 * website was registered or first archived is research for ordering only and
 * never appears on the page: a visitor wants the work, not its web history.
 *
 * To add a project: add its images under src/assets/work/<slug>/, add an
 * entry to `projects` with its state, and add its words to work.copy.json.
 * Its state decides the section it sits in on /work/. To add an organization:
 * add an entry to `network`, place it in an area of the `map`, and add its
 * two lines of copy. A title the production company has announced but not
 * made goes in `slate`. Only link a site that is live and says what it is.
 */
import type { ImageMetadata } from "astro";
import copyJson from "./work.copy.json";

import egHero from "../assets/work/elaines-garden/hero.jpg";
import egDome from "../assets/work/elaines-garden/dome-day.jpg";
import egAerial from "../assets/work/elaines-garden/aerial.jpg";
import egTropical from "../assets/work/elaines-garden/tropical.jpg";
import egPierAerial from "../assets/work/elaines-garden/pier-aerial.jpg";
import egPierHall from "../assets/work/elaines-garden/pier-welcome-hall.jpg";
import egPierSkyWalk from "../assets/work/elaines-garden/pier-sky-walk.jpg";
import egPierBlue from "../assets/work/elaines-garden/pier-blue-hour.jpg";
import egFilmPoster from "../assets/work/elaines-garden/film-poster.jpg";
import ssHero from "../assets/work/shamba-sawa/hero.jpg";
import ssInterior from "../assets/work/shamba-sawa/interior.jpg";
import ssCutaway from "../assets/work/shamba-sawa/cutaway.jpg";
import ptfTalk from "../assets/blogs/speaking-on-the-future-of-school-food/image.jpg";
import ptfDeck from "../assets/work/planting-the-future/deck-cover.jpg";
import westtownCover from "../assets/work/westtown-cea-pilot/cover.jpg";
import bnpHero from "../assets/work/a-brave-new-philadelphia/hero.jpg";
import iahInterview from "../assets/work/i-am-hungry-in-philadelphia/final-interview.jpg";
import cgLogo from "../assets/work/concrete-greens/logo.jpg";
import rjrCover from "../assets/work/run-joe-run/cover.jpg";
import baseballCover from "../assets/work/every-great-baseball-player/cover.jpg";
import velvetMonogram from "../assets/work/velvet-riot/monogram.jpg";
import vgLogo from "../assets/work/veggie-graffiti/logo.jpg";
import a3hLogo from "../assets/work/another-3-hearts/logo.jpg";
import posterShadowMan from "../assets/work/another-3-hearts/shadow-man.jpg";
import posterTripleA from "../assets/work/another-3-hearts/triple-a.jpg";
import posterBraveNewWorld from "../assets/work/another-3-hearts/a-brave-new-world.jpg";
import posterMarginalized from "../assets/work/another-3-hearts/marginalized.jpg";
import poster36Hours from "../assets/work/another-3-hearts/36-hours.jpg";
import posterBoysWeekend from "../assets/work/another-3-hearts/boys-weekend.jpg";
import posterBettyCarter from "../assets/work/another-3-hearts/betty-carter-live.jpg";
import posterCadillacClub from "../assets/work/another-3-hearts/the-cadillac-club.jpg";
import posterGasoline from "../assets/work/another-3-hearts/gasoline.jpg";
import posterElements from "../assets/work/another-3-hearts/the-elements-of-edgy-enlightenment.jpg";

export const SITE = "https://harryhayman.com";
export const PERSON_ID = `${SITE}/#person`;
/* Gemini Strategic Consultants is already a node in the site-wide graph. */
export const GEMINI_ID = `${SITE}/#gemini`;

export interface WorkImage {
  src: ImageMetadata;
  alt: string;
  caption?: string;
  /** "contain" shows the whole image on a quiet ground (covers, logos, documents). */
  fit?: "cover" | "contain";
  /** CSS object-position for a cropped image, when the subject is off centre. */
  position?: string;
}

export interface WorkLink {
  label: string;
  href: string;
  /** A short note shown beside the link, for example who can open it. */
  note?: string;
}

export interface WorkEvent {
  /** YYYY, YYYY-MM or YYYY-MM-DD: when something happened to the work itself. */
  date: string;
  label: string;
  /** A published source for the date, such as a newspaper. */
  source?: string;
  href?: string;
}

export interface WorkSection {
  /** Key of the paragraphs in work.copy.json -> projects[slug].blocks. */
  block: string;
  heading: string;
  images?: WorkImage[];
  video?: { src: string; poster: ImageMetadata; title: string; caption: string; seconds: number; published: string };
  links?: WorkLink[];
}

/**
 * Where a piece of work stands. It decides the section a project sits in on
 * /work/ and the colour of its dot on the map.
 */
export type WorkState = "in-progress" | "completed" | "ended" | "slate";

export const STATE_LABEL: Record<WorkState, string> = {
  "in-progress": "In progress",
  completed: "Completed",
  ended: "No longer active",
  slate: "Announced, not yet produced",
};

export interface WorkProject {
  slug: string;
  title: string;
  subtitle?: string;
  kind: string;
  state: WorkState;
  /** Talks, proposals and presentations sit on their own shelf, whatever their state. */
  shelf?: "documents";
  /** The status as a visitor reads it: "In production", "Completed August 2026". */
  status: string;
  /** Shown as written: "2025 to 2026". Left out when the work has no public dates. */
  years?: string;
  /** YYYY or YYYY-MM the work began, for structured data. */
  started?: string;
  role: string;
  schemaType: "CreativeWork" | "Book" | "Movie" | "TVSeries" | "PresentationDigitalDocument" | "Project" | "Report";
  /** The verb that ties Harry to the work in structured data. */
  schemaRole: "creator" | "author" | "producer";
  cover?: WorkImage;
  sections: WorkSection[];
  credits: { role: string; name: string; href?: string }[];
  links: WorkLink[];
  relatedPosts: string[];
  relatedNetwork: string[];
  events: WorkEvent[];
  /** False for small entries that show as a card only. */
  page: boolean;
  /** Where a card-only entry points instead, when it is shown somewhere else on the site. */
  href?: string;
}

export const A3H_PAGE = "/work/another-3-hearts-experience/";

export const projects: WorkProject[] = [
  /* ---- In progress ---- */
  {
    slug: "elaines-garden",
    title: "Elaine's Garden",
    kind: "Venture concept",
    state: "in-progress",
    status: "In development",
    years: "2025 to 2026",
    started: "2025-11",
    role: "Concept by Harry Hayman",
    schemaType: "Project",
    schemaRole: "creator",
    cover: { src: egHero, alt: "Concept rendering of Elaine's Garden, a glass dome botanical garden lit at dusk", position: "50% 42%" },
    sections: [
      {
        block: "concept",
        heading: "A garden that grows all year",
        images: [
          { src: egDome, alt: "Concept rendering of the Elaine's Garden dome in afternoon light", caption: "The dome, afternoon." },
          { src: egAerial, alt: "Aerial concept rendering of Elaine's Garden and its grounds by the river", caption: "The garden from above." },
          { src: egTropical, alt: "Concept rendering of the tropical climate room inside Elaine's Garden", caption: "The tropical room." },
        ],
      },
      {
        block: "pier",
        heading: "Elaine's Garden at Cherry Street Pier",
        images: [
          { src: egPierAerial, alt: "Concept rendering of Elaine's Garden on Cherry Street Pier seen from the southeast", caption: "The pier from the southeast." },
          { src: egPierHall, alt: "Concept rendering of the Welcome Hall of Elaine's Garden at Cherry Street Pier", caption: "Welcome Hall." },
          { src: egPierSkyWalk, alt: "Concept rendering of the elevated Sky Walk above the growing rooms", caption: "Sky Walk." },
          { src: egPierBlue, alt: "Aerial concept rendering of Cherry Street Pier at blue hour", caption: "The pier at blue hour." },
        ],
      },
      {
        block: "model_and_film",
        heading: "Walk through it",
        video: {
          src: "/work/elaines-garden/cherry-street-pier-walkthrough.mp4",
          poster: egFilmPoster,
          title: "Elaine's Garden at Cherry Street Pier: walkthrough film",
          caption: "Walkthrough film of the Cherry Street Pier concept study, 72 seconds.",
          seconds: 72,
          published: "2026-12-11",
        },
        links: [
          { label: "Open the 3D model", href: "https://www.elainesgardens.com/explore/", note: "On the project's site, open to invited stakeholders." },
        ],
      },
    ],
    credits: [
      { role: "Concept", name: "Harry Hayman" },
      { role: "Business plan", name: "Amy Mellinger, Phoenix Strategic Consulting", href: "https://phoenixstrategic.co/" },
    ],
    links: [{ label: "elainesgardens.com", href: "https://www.elainesgardens.com/", note: "Open to invited stakeholders." }],
    relatedPosts: [],
    relatedNetwork: ["green-soul-gardens", "concrete-greens", "gemini-strategic-consultants"],
    events: [
      { date: "2025-11", label: "Elaine's Garden: concept work begins" },
      { date: "2025-12", label: "Elaine's Garden: pitch deck completed" },
      { date: "2026-11", label: "Elaine's Garden: full presentation, website and walkable 3D model completed" },
      { date: "2026-12", label: "Elaine's Garden at Cherry Street Pier: concept study and walkthrough film" },
    ],
    page: true,
  },
  {
    slug: "i-am-hungry-in-philadelphia",
    title: "I Am Hungry in Philadelphia",
    subtitle: "The Many Faces of Food Insecurity",
    kind: "Documentary film",
    state: "in-progress",
    status: "In postproduction",
    years: "2023 to today",
    started: "2023",
    role: "Produced by Harry Hayman",
    schemaType: "Movie",
    schemaRole: "producer",
    cover: {
      src: iahInterview,
      alt: "Harry Hayman answers the director's questions at the altar rail of a Philadelphia church, filming the final interview for I Am Hungry in Philadelphia",
      caption: "The final interview, December 2026. Photo: Fox Murray.",
    },
    sections: [
      { block: "film", heading: "The film" },
      { block: "animations", heading: "Three animated segments" },
    ],
    credits: [
      { role: "Producer", name: "Harry Hayman" },
      { role: "Director", name: "Kaloni Davis" },
      { role: "Story", name: "David J. Greenberg" },
      { role: "Production company", name: "Another 3 Hearts Experience", href: A3H_PAGE },
    ],
    links: [{ label: "iamhungryinphilly.com", href: "https://iamhungryinphilly.com/" }],
    relatedPosts: [
      "harry-hayman-behind-the-scenes-of-building-a-documentary-on-hunger-and-whyy-it-matters",
      "harry-hayman-captures-raw-truth-on-north-philadelphia-streets-for-i-am-hungry-documentary",
      "i-am-hungry-the-final-stretch",
    ],
    relatedNetwork: ["another-3-hearts-experience", "feed-philly-coalition"],
    events: [
      { date: "2025-10", label: "I Am Hungry in Philadelphia: work begins on three animated segments" },
      { date: "2026-01", label: "I Am Hungry in Philadelphia: the three animated segments are completed" },
      { date: "2026-12-19", label: "I Am Hungry in Philadelphia: the final interview is filmed in a Philadelphia church" },
    ],
    page: true,
  },
  {
    slug: "the-ninth-floor",
    title: "The Ninth Floor",
    kind: "Film",
    state: "in-progress",
    status: "Coming soon",
    years: "2026",
    started: "2026",
    role: "Written by Harry Hayman",
    schemaType: "Movie",
    schemaRole: "author",
    sections: [],
    credits: [],
    links: [],
    relatedPosts: [
      "the-ninth-floor-psychological-thriller",
      "the-ninth-floor-overnight-concierge-thriller",
      "off-the-wall-gallery-dirty-franks-the-ninth-floor",
      "the-ninth-floor-making-a-movie-in-philadelphia",
      "the-ninth-floor-orson-welles-the-trial",
    ],
    relatedNetwork: ["another-3-hearts-experience"],
    events: [{ date: "2026-12", label: "The Ninth Floor: the screenplay moves toward the screen, with locations being scouted in Philadelphia" }],
    page: false,
    href: `${A3H_PAGE}#the-ninth-floor`,
  },
  {
    slug: "shamba-sawa",
    title: "Shamba Sawa",
    subtitle: "Food Access Initiative and mobile food factory",
    kind: "Initiative and product concept",
    state: "in-progress",
    status: "Mobile unit in concept",
    years: "2026",
    started: "2026",
    role: "Concept by Harry Hayman",
    schemaType: "Project",
    schemaRole: "creator",
    cover: { src: ssHero, alt: "Concept rendering of the Shamba Sawa mobile hydroponic food factory on a trailer" },
    sections: [
      { block: "initiative", heading: "The Food Access Initiative", links: [{ label: "shambasawafoodaccessinitiative.org", href: "https://shambasawafoodaccessinitiative.org/" }] },
      {
        block: "mobile_unit",
        heading: "A farm on a trailer",
        images: [
          { src: ssInterior, alt: "Concept rendering of the growing racks inside the Shamba Sawa mobile unit", caption: "Inside the unit." },
          { src: ssCutaway, alt: "Labeled cutaway drawing of the Shamba Sawa mobile hydroponic food factory", caption: "Labeled cutaway." },
        ],
      },
    ],
    credits: [{ role: "Concept", name: "Harry Hayman" }],
    links: [{ label: "shambasawafoodaccessinitiative.org", href: "https://shambasawafoodaccessinitiative.org/" }],
    relatedPosts: [],
    relatedNetwork: ["shamba-sawa-food-access-initiative", "concrete-greens", "feed-philly-coalition"],
    events: [{ date: "2026-07", label: "Shamba Sawa: mobile hydroponic food factory concept drawn in six views" }],
    page: true,
  },
  {
    slug: "every-great-baseball-player",
    title: "Every Great Baseball Player Was Once a Beginner",
    kind: "Picture book",
    state: "in-progress",
    status: "In progress, not yet published",
    years: "2026",
    started: "2026-01",
    role: "Written by Harry Hayman",
    schemaType: "Book",
    schemaRole: "author",
    cover: { src: baseballCover, alt: "Cover of the picture book Every Great Baseball Player Was Once a Beginner, by Harry Hayman", fit: "contain" },
    sections: [{ block: "book", heading: "The book" }],
    credits: [{ role: "Author", name: "Harry Hayman" }],
    links: [],
    relatedPosts: [],
    relatedNetwork: ["another-3-hearts-experience"],
    events: [{ date: "2026-01", label: "Every Great Baseball Player Was Once a Beginner: Harry begins the picture book" }],
    page: true,
  },
  {
    slug: "shadow-man",
    title: "Shadow Man",
    kind: "Short film",
    state: "in-progress",
    status: "In development",
    years: "2026",
    started: "2026-07",
    role: "Another 3 Hearts Experience",
    schemaType: "Movie",
    schemaRole: "producer",
    cover: { src: posterShadowMan, alt: "A man half lit in a dark room, the image Another 3 Hearts Experience shared for its short film Shadow Man", position: "50% 72%" },
    sections: [],
    credits: [],
    links: [{ label: "On Instagram", href: "https://www.instagram.com/another3hearts/p/DaiNW3BCotL/" }],
    relatedPosts: [],
    relatedNetwork: ["another-3-hearts-experience"],
    events: [{ date: "2026-07", label: "Shadow Man: Another 3 Hearts Experience shares its short film in development" }],
    page: false,
    href: `${A3H_PAGE}#shadow-man`,
  },
  {
    slug: "the-jungle-animated",
    title: "The Jungle Animated",
    kind: "Animated series concept",
    state: "in-progress",
    status: "In development, open to production partners",
    role: "Created by Harry Hayman",
    schemaType: "TVSeries",
    schemaRole: "creator",
    sections: [{ block: "series", heading: "The series" }],
    credits: [{ role: "Creator", name: "Harry Hayman" }],
    links: [{ label: "jungleanimated.com", href: "https://jungleanimated.com/" }],
    relatedPosts: [],
    relatedNetwork: ["another-3-hearts-experience"],
    events: [],
    page: true,
  },

  /* ---- Completed ---- */
  {
    slug: "a-brave-new-philadelphia",
    title: "A Brave New Philadelphia",
    kind: "Short film",
    state: "completed",
    status: "Completed August 2026",
    years: "2026",
    started: "2026-05",
    role: "Written and presented by Harry Hayman",
    schemaType: "Movie",
    schemaRole: "author",
    cover: { src: bnpHero, alt: "Harry Hayman speaking to camera on a Philadelphia street in the film A Brave New Philadelphia" },
    sections: [
      {
        block: "film",
        heading: "The film",
        links: [{ label: "Watch a 64 second cut", href: "https://appynox.com/video/talking-heads/futurist-amantes-ai/" }],
      },
    ],
    credits: [
      { role: "Writer and presenter", name: "Harry Hayman" },
      { role: "Camera", name: "Fox Murray" },
      { role: "A film by", name: "Futurist Amantes", href: "https://futuristamantes.com/" },
      { role: "Production", name: "Another 3 Hearts Experience", href: A3H_PAGE },
    ],
    links: [{ label: "futuristamantes.com", href: "https://futuristamantes.com/" }],
    relatedPosts: [],
    relatedNetwork: ["another-3-hearts-experience", "philadelphia-food-economy"],
    events: [
      { date: "2026-05", label: "A Brave New Philadelphia: production begins" },
      { date: "2026-08", label: "A Brave New Philadelphia: film completed" },
    ],
    page: true,
  },
  {
    slug: "run-joe-run",
    title: "Run Joe Run",
    subtitle: "Meet the Everyday Superhero",
    kind: "Picture book",
    state: "completed",
    status: "Completed, not yet published",
    years: "2026",
    started: "2025-12",
    role: "Written by Harry Hayman",
    schemaType: "Book",
    schemaRole: "author",
    cover: { src: rjrCover, alt: "Cover of the picture book Run Joe Run: Meet the Everyday Superhero, written by Harry Hayman", fit: "contain" },
    sections: [{ block: "book", heading: "The book" }],
    credits: [{ role: "Author", name: "Harry Hayman" }],
    links: [],
    relatedPosts: [],
    relatedNetwork: ["another-3-hearts-experience"],
    events: [{ date: "2026-01", label: "Run Joe Run: picture book completed" }],
    page: true,
  },
  {
    slug: "velvet-riot",
    title: "The Velvet Riot Wig Co.",
    kind: "Brand identity",
    state: "completed",
    status: "Identity completed",
    years: "2026",
    started: "2026-03",
    role: "Developed in Harry Hayman's network",
    schemaType: "CreativeWork",
    schemaRole: "creator",
    cover: { src: velvetMonogram, alt: "Monogram and wordmark of The Velvet Riot Wig Co.", fit: "contain" },
    sections: [],
    credits: [],
    links: [],
    relatedPosts: [],
    relatedNetwork: [],
    events: [],
    page: false,
  },

  /* ---- Documents: talks, proposals and presentations ---- */
  {
    slug: "planting-the-future",
    title: "Planting the Future",
    subtitle: "How Schools Can Lead the Local Food Revolution",
    kind: "Talk and presentation",
    state: "completed",
    shelf: "documents",
    status: "Presented August 2025",
    years: "2025",
    started: "2025-08",
    role: "Written and presented by Harry Hayman",
    schemaType: "PresentationDigitalDocument",
    schemaRole: "author",
    cover: { src: ptfTalk, alt: "Harry Hayman presenting to educators at the Community Schools Becoming Experts Conference", position: "50% 24%" },
    sections: [
      {
        block: "talk",
        heading: "The talk",
        images: [{ src: ptfDeck, alt: "Opening slide of Planting the Future: How Schools Can Lead the Local Food Revolution, by Harry Hayman", caption: "The opening slide.", fit: "contain" }],
      },
    ],
    credits: [{ role: "Author and presenter", name: "Harry Hayman" }],
    links: [],
    relatedPosts: [
      "speaking-on-the-future-of-school-food",
      "growing-futures-how-fox-chase-farm-and-dr-mandy-manna-are-transforming-urban-agricultural-education",
    ],
    relatedNetwork: ["concrete-greens", "philadelphia-food-economy"],
    events: [{ date: "2025-08", label: "Planting the Future: presented at the City of Philadelphia's Community Schools Becoming Experts Conference" }],
    page: true,
  },
  {
    slug: "westtown-cea-pilot",
    title: "Westtown Hybrid CEA Farming Pilot",
    subtitle: "Pennsylvania's First Hybrid CEA + Traditional Farming Pilot",
    kind: "Proposal",
    state: "completed",
    shelf: "documents",
    status: "Proposed August 2025",
    years: "2025",
    started: "2025-08",
    role: "Proposal by Harry Hayman",
    schemaType: "Report",
    schemaRole: "author",
    cover: { src: westtownCover, alt: "First page of the proposal Pennsylvania's First Hybrid CEA + Traditional Farming Pilot, Westtown, Chester County", fit: "contain" },
    sections: [{ block: "proposal", heading: "The proposal" }],
    credits: [{ role: "Author", name: "Harry Hayman" }],
    links: [],
    relatedPosts: [],
    relatedNetwork: ["concrete-greens", "philadelphia-food-economy"],
    events: [{ date: "2025-08", label: "Westtown, Chester County: hybrid CEA and traditional farming pilot proposed" }],
    page: true,
  },

  /* ---- Earlier projects, no longer active ---- */
  {
    slug: "veggie-graffiti",
    title: "Veggie Graffiti",
    kind: "Indoor farm",
    state: "ended",
    status: "No longer active",
    years: "2023 to 2025",
    started: "2023",
    role: "One of Harry Hayman's ventures",
    schemaType: "Project",
    schemaRole: "creator",
    cover: { src: vgLogo, alt: "Veggie Graffiti wordmark", fit: "contain" },
    sections: [{ block: "farm", heading: "The farm" }],
    credits: [],
    links: [],
    relatedPosts: [],
    relatedNetwork: ["concrete-greens"],
    events: [{ date: "2023", label: "Veggie Graffiti: Harry's hydroponic microgreens farm in Philadelphia begins" }],
    page: true,
  },
];

/* ------------------------------------------------------------------ */

/**
 * The film slate of Another 3 Hearts Experience: titles the company has
 * announced, each with the poster it published, none produced yet.
 */
export interface SlateTitle {
  slug: string;
  title: string;
  /** What it is: Film, Documentary, Rock opera, Memoir, Series. */
  form: string;
  /** The line on the company's own poster. */
  tagline: string;
  /** Left out when the published poster cannot be shown (stock photo marks). */
  poster?: WorkImage;
  /** Documentaries sit with the documentaries; everything else on the slate. */
  branch: "documentaries" | "slate";
  /** Where the company published the title and its poster. */
  source: WorkLink;
}

const A3H_INSTAGRAM_2021 = "https://www.instagram.com/harryhayman3heartsexperience/p";
const A3H_SITE = "https://another3heartsexperience.com/";

export const slate: SlateTitle[] = [
  {
    slug: "betty-carter-live",
    title: "Betty Carter Live",
    form: "Documentary",
    tagline: "Previously unreleased documentary of the making of The Audience with Betty Carter",
    poster: { src: posterBettyCarter, alt: "Poster for Betty Carter Live, a documentary from Another 3 Hearts Experience" },
    branch: "documentaries",
    source: { label: "Poster on Instagram", href: `${A3H_INSTAGRAM_2021}/CQWKXBuD1lQ/` },
  },
  {
    slug: "the-cadillac-club",
    title: "The Cadillac Club",
    form: "Documentary",
    tagline: "Rhythms of resilience",
    poster: { src: posterCadillacClub, alt: "Poster for The Cadillac Club, a documentary from Another 3 Hearts Experience" },
    branch: "documentaries",
    source: { label: "On the company's site", href: A3H_SITE },
  },
  {
    slug: "triple-a",
    title: "Triple A",
    form: "Film",
    tagline: "The incredible true story of the beginning of intermediate little league baseball",
    poster: { src: posterTripleA, alt: "Poster for Triple A, a film from Another 3 Hearts Experience, with a baseball field" },
    branch: "slate",
    source: { label: "Poster on Instagram", href: `${A3H_INSTAGRAM_2021}/CQWA1K3jtGC/` },
  },
  {
    slug: "36-hours",
    title: "36 Hours",
    form: "Film",
    tagline: "Strangers with nothing in common, except each other",
    poster: { src: poster36Hours, alt: "Poster for 36 Hours, a film from Another 3 Hearts Experience" },
    branch: "slate",
    source: { label: "Poster on Instagram", href: `${A3H_INSTAGRAM_2021}/CQWE5QLjQe6/` },
  },
  {
    slug: "boys-weekend",
    title: "Boys Weekend",
    form: "Film",
    tagline: "I never had any friends like I had when I was 12, that's why I still have them now",
    poster: { src: posterBoysWeekend, alt: "Poster for Boys Weekend, a film from Another 3 Hearts Experience, with a lake and a dock" },
    branch: "slate",
    source: { label: "Poster on Instagram", href: `${A3H_INSTAGRAM_2021}/CQWGhrND21g/` },
  },
  {
    slug: "dominic",
    title: "Dominic",
    form: "Film",
    tagline: "The greatest things in life are the small things",
    branch: "slate",
    source: { label: "Poster on Instagram", href: `${A3H_INSTAGRAM_2021}/CQWEUIJje-X/` },
  },
  {
    slug: "marginalized",
    title: "Marginalized",
    form: "Film",
    tagline: "Writings from those on the fringe",
    poster: { src: posterMarginalized, alt: "Poster for Marginalized, handwritten on a sheet of lined paper" },
    branch: "slate",
    source: { label: "Poster on Instagram", href: `${A3H_INSTAGRAM_2021}/CQWEAC8jx0y/` },
  },
  {
    slug: "a-brave-new-world",
    title: "A Brave New World",
    form: "Rock opera",
    tagline: "A multimedia, multi-genre rock opera: a dystopian fantasia of the mind",
    poster: { src: posterBraveNewWorld, alt: "Poster for A Brave New World, a rock opera from Another 3 Hearts Experience" },
    branch: "slate",
    source: { label: "Poster on Instagram", href: `${A3H_INSTAGRAM_2021}/CQWDhUEjENd/` },
  },
  {
    slug: "gasoline",
    title: "Gasoline",
    form: "Memoir",
    tagline: "Fuel of a generation",
    poster: { src: posterGasoline, alt: "Poster for Gasoline, a memoir, shown as a red gasoline can" },
    branch: "slate",
    source: { label: "On the company's site", href: A3H_SITE },
  },
  {
    slug: "the-elements-of-edgy-enlightenment",
    title: "The Elements of Edgy Enlightenment",
    form: "Series",
    tagline: "Featuring Harrison Graham",
    poster: { src: posterElements, alt: "Poster for The Elements of Edgy Enlightenment, laid out as a periodic table" },
    branch: "slate",
    source: { label: "On the company's site", href: A3H_SITE },
  },
];

/* ------------------------------------------------------------------ */

/** One item on a branch of the map: a work, a title on the slate, a channel. */
export interface BranchItem {
  label: string;
  state: WorkState;
  href?: string;
  /** True when the link leaves harryhayman.com. */
  external?: boolean;
}

/** A labelled branch of the map: Documentaries, Scripts and slate, Talks and proposals. */
export interface Branch {
  label: string;
  items: BranchItem[];
}

export interface NetworkEntity {
  slug: string;
  name: string;
  /** Harry's tie, as a short label: Founder, Producer, Curator. */
  tie: string;
  /** Only a site that is live and says what it is. */
  site?: WorkLink;
  /** A public profile to link when the organization has no working site of its own. */
  profile?: WorkLink;
  /** Its own page in the Work section, when it has one. */
  page?: string;
  /** Set when the organization is no longer active. */
  state?: "ended";
  logo?: WorkImage;
  /** The works that grow from it, grouped. */
  branches?: Branch[];
  schemaType: "Organization" | "NGO" | "Restaurant" | "WebSite" | "CreativeWork" | "LocalBusiness";
  /** How the Organization node points back at Harry. */
  schemaTie?: "founder" | "member";
}

export const projectBySlug = (slug: string) => projects.find((project) => project.slug === slug);
export const slateBySlug = (slug: string) => slate.find((title) => title.slug === slug);
export const workPath = (slug: string) => `/work/${slug}/`;

/** Where a project's card and map node point: its page, its place elsewhere, or its card on /work/. */
export const projectHref = (project: WorkProject) =>
  project.page ? workPath(project.slug) : project.href ?? `/work/#${project.slug}`;

/** A branch item for a project, by slug. */
const workItem = (slug: string, label?: string): BranchItem => {
  const project = projectBySlug(slug);
  if (!project) throw new Error(`work.ts: no project "${slug}"`);
  return { label: label ?? project.title, state: project.state, href: projectHref(project) };
};

/** A branch item for a title on the slate, by slug. */
const slateItem = (slug: string): BranchItem => {
  const title = slateBySlug(slug);
  if (!title) throw new Error(`work.ts: no slate title "${slug}"`);
  return { label: title.title, state: "slate", href: `${A3H_PAGE}#${title.slug}` };
};

export const network: NetworkEntity[] = [
  {
    slug: "another-3-hearts-experience",
    name: "Another 3 Hearts Experience",
    tie: "Founder",
    site: { label: "another3heartsexperience.com", href: A3H_SITE },
    page: A3H_PAGE,
    logo: { src: a3hLogo, alt: "Another 3 Hearts Experience logo", fit: "contain" },
    branches: [
      {
        label: "Documentaries",
        items: [
          workItem("i-am-hungry-in-philadelphia"),
          { label: "Next documentary, on mural arts and dementia", state: "in-progress", href: `${A3H_PAGE}#next-documentary` },
          slateItem("betty-carter-live"),
          slateItem("the-cadillac-club"),
        ],
      },
      {
        label: "Films and series",
        items: [
          workItem("the-ninth-floor"),
          workItem("a-brave-new-philadelphia"),
          workItem("shadow-man"),
          workItem("the-jungle-animated"),
        ],
      },
      {
        label: "Scripts and slate",
        items: slate.filter((title) => title.branch === "slate").map((title) => slateItem(title.slug)),
      },
      {
        label: "Books",
        items: [workItem("run-joe-run"), workItem("every-great-baseball-player")],
      },
    ],
    schemaType: "Organization",
    schemaTie: "founder",
  },
  {
    slug: "feed-philly-coalition",
    name: "Feed Philly Coalition",
    tie: "Founder",
    site: { label: "feedphillycoalition.org", href: "https://feedphillycoalition.org/" },
    schemaType: "NGO",
    schemaTie: "founder",
  },
  {
    slug: "philadelphia-food-economy",
    name: "Philadelphia Food Economy",
    tie: "Platform he leads",
    site: { label: "philadelphiafoodeconomy.com", href: "https://www.philadelphiafoodeconomy.com/" },
    schemaType: "WebSite",
  },
  {
    slug: "concrete-greens",
    name: "Concrete Greens",
    tie: "Venture he leads",
    profile: { label: "Concrete Greens on LinkedIn", href: "https://www.linkedin.com/company/concrete-greens/" },
    logo: { src: cgLogo, alt: "Concrete Greens logo: a seedling breaking through a slab of concrete", fit: "contain" },
    schemaType: "Organization",
  },
  {
    slug: "shamba-sawa-food-access-initiative",
    name: "Shamba Sawa Food Access Initiative",
    tie: "Initiative in his network",
    site: { label: "shambasawafoodaccessinitiative.org", href: "https://shambasawafoodaccessinitiative.org/" },
    branches: [{ label: "Concepts", items: [workItem("shamba-sawa", "Mobile hydroponic food factory")] }],
    schemaType: "NGO",
  },
  {
    slug: "green-soul-gardens",
    name: "Green Soul Gardens",
    tie: "His living-wall venture",
    site: { label: "greensoulgardens.com", href: "https://greensoulgardens.com/" },
    schemaType: "Organization",
  },
  {
    slug: "veggie-graffiti",
    name: "Veggie Graffiti",
    tie: "His earlier venture",
    page: workPath("veggie-graffiti"),
    state: "ended",
    schemaType: "Organization",
    schemaTie: "founder",
  },
  {
    slug: "philadelphia-jazz-experience",
    name: "The Philadelphia Jazz Experience",
    tie: "Founder",
    site: { label: "philadelphiajazzexperience.org", href: "https://philadelphiajazzexperience.org/" },
    schemaType: "NGO",
    schemaTie: "founder",
  },
  {
    slug: "south",
    name: "SOUTH Restaurant and Jazz Club",
    tie: "Director of Operations, Bynum Hospitality Group",
    site: { label: "southjazzkitchen.com", href: "https://www.southjazzkitchen.com/" },
    schemaType: "Restaurant",
  },
  {
    slug: "no-ads-only-art",
    name: "No Ads! Only Art!",
    tie: "Curator",
    site: { label: "noadsonlyartphilly.com", href: "https://noadsonlyartphilly.com/" },
    schemaType: "CreativeWork",
  },
  {
    slug: "gemini-strategic-consultants",
    name: "Gemini Strategic Consultants",
    tie: "Founder",
    site: { label: "geministrategicconsultants.com", href: "https://www.geministrategicconsultants.com/" },
    schemaType: "Organization",
    schemaTie: "founder",
  },
  {
    slug: "harry-hayman-creative",
    name: "Harry Hayman Creative",
    tie: "His creative studio",
    profile: { label: "Harry Hayman Creative on LinkedIn", href: "https://www.linkedin.com/company/harryhaymancreative/" },
    schemaType: "Organization",
    schemaTie: "founder",
  },
  {
    slug: "harmony-touch-home-care",
    name: "Harmony Touch Home Care",
    tie: "In his network",
    site: { label: "harmonytouchhomecare.com", href: "https://www.harmonytouchhomecare.com/" },
    schemaType: "LocalBusiness",
  },
  {
    slug: "harry-hayman-philadelphia",
    name: "Harry Hayman Philadelphia",
    tie: "His Philadelphia profile",
    site: { label: "harryhaymanphiladelphia.com", href: "https://harryhaymanphiladelphia.com/" },
    schemaType: "WebSite",
  },
  {
    slug: "harry-hayman-travels",
    name: "Harry Hayman Travels",
    tie: "His travel journal",
    site: { label: "harryhaymantravels.com", href: "https://harryhaymantravels.com/" },
    schemaType: "WebSite",
  },
];

export const entityBySlug = (slug: string) => network.find((entity) => entity.slug === slug);
/** Where an organization is shown: its own page, or its node on the map. */
export const entityHref = (entity: NetworkEntity) => entity.page ?? `/work/#${entity.slug}`;
/** The structured-data id of an organization, shared by every page that names it. */
export const entityId = (entity: NetworkEntity) =>
  entity.slug === "gemini-strategic-consultants"
    ? GEMINI_ID
    : entity.slug === "another-3-hearts-experience"
      ? `${SITE}${A3H_PAGE}#organization`
      : `${SITE}/work/#${entity.slug}`;

/* ------------------------------------------------------------------ */

/**
 * The map: Harry at the centre, the areas of his work around him, the
 * organizations in each area, and the branches of work that grow from them.
 * An area can hold works of its own that no single organization owns.
 */
export interface MapArea {
  slug: string;
  name: string;
  entities: string[];
  branches?: Branch[];
}

export const map: MapArea[] = [
  {
    slug: "film-and-storytelling",
    name: "Film and storytelling",
    entities: ["another-3-hearts-experience"],
  },
  {
    slug: "food-farming-and-gardens",
    name: "Food, farming and gardens",
    entities: [
      "feed-philly-coalition",
      "philadelphia-food-economy",
      "concrete-greens",
      "shamba-sawa-food-access-initiative",
      "green-soul-gardens",
      "veggie-graffiti",
    ],
    branches: [
      { label: "Ventures and concepts", items: [workItem("elaines-garden")] },
      { label: "Talks and proposals", items: [workItem("planting-the-future"), workItem("westtown-cea-pilot")] },
    ],
  },
  {
    slug: "jazz-hospitality-and-the-arts",
    name: "Jazz, hospitality and the arts",
    entities: ["philadelphia-jazz-experience", "south", "no-ads-only-art"],
    branches: [
      {
        label: "Events",
        items: [
          {
            label: "The first Philadelphia Jazz Festival, 2017",
            state: "completed",
            href: "https://downbeat.com/news/detail/carrington-cohen-push-jazz-forward-in-philly",
            external: true,
          },
        ],
      },
    ],
  },
  {
    slug: "consulting-and-brand-work",
    name: "Consulting and brand work",
    entities: ["gemini-strategic-consultants", "harry-hayman-creative", "harmony-touch-home-care"],
    branches: [{ label: "Brand identity", items: [workItem("velvet-riot")] }],
  },
  {
    slug: "his-own-channels",
    name: "His own channels",
    entities: ["harry-hayman-philadelphia", "harry-hayman-travels"],
    branches: [{ label: "Writing", items: [{ label: "The blog on harryhayman.com", state: "in-progress", href: "/blog/" }] }],
  },
];

/* Dated events that belong to an organization or to Harry rather than to one project. */
export const milestones: (WorkEvent & { link?: string })[] = [
  {
    date: "2017-04",
    label: "Executive director of the first Philadelphia Jazz Festival, 23 to 30 April 2017",
    source: "DownBeat, 27 April 2017",
    href: "https://downbeat.com/news/detail/carrington-cohen-push-jazz-forward-in-philly",
  },
  {
    date: "2021-06",
    label: "Another 3 Hearts Experience presents its film titles, each with a poster",
    link: `${A3H_PAGE}#slate`,
  },
  {
    date: "2026-09",
    label: "Another 3 Hearts Experience: its next documentary, on mural arts and dementia, at the concept stage",
    link: `${A3H_PAGE}#next-documentary`,
  },
];

/* ------------------------------------------------------------------ */

export interface WorkCopy {
  hub: {
    title: string;
    lede: string;
    meta_description: string;
    now_intro?: string;
    map_intro: string;
    in_progress_intro: string;
    completed_intro: string;
    scripts_intro: string;
    documents_intro: string;
    earlier_intro: string;
    timeline_intro: string;
  };
  projects: Record<string, { card: string; line?: string; meta_description?: string; lede?: string; blocks?: Record<string, string[]> }>;
  entities: Record<string, { about: string; connection: string; line?: string }>;
  studio: {
    meta_description: string;
    lede: string;
    blocks: { about: string[] };
    documentaries_intro: string;
    films_intro: string;
    scripts_intro: string;
    books_intro: string;
    next_documentary: string;
  };
}

export const copy = copyJson as WorkCopy;

/** The short line under a title on a tile: the line when the copy has one, else the card. */
export const projectLine = (slug: string) => copy.projects[slug]?.line ?? copy.projects[slug]?.card ?? "";

/**
 * Now: the work Harry is most focused on, first on /work/, in Anuj's order
 * (2026-12-21). A project or an organization. Change the order here.
 */
export type NowItem = { type: "project"; slug: string } | { type: "entity"; slug: string };
export const now: NowItem[] = [
  { type: "project", slug: "elaines-garden" },
  { type: "entity", slug: "concrete-greens" },
  { type: "project", slug: "i-am-hungry-in-philadelphia" },
  { type: "project", slug: "the-ninth-floor" },
];

/** Projects tied to an organization, for the works an organization's card names. */
export const projectsOf = (entitySlug: string) =>
  projects.filter((project) => project.relatedNetwork.includes(entitySlug) && project.state !== "ended");

/* The sections of /work/, in order. Each project sits in exactly one. */
export const inProgress = projects.filter((project) => project.state === "in-progress" && !project.shelf);
export const completed = projects.filter((project) => project.state === "completed" && !project.shelf);
export const documents = projects.filter((project) => project.shelf === "documents");
export const earlier = projects.filter((project) => project.state === "ended" && !project.shelf);

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2026-06-20" -> "20 June 2026", "2026-06" -> "June 2026", "2026" -> "2026". */
export function formatDate(date: string): string {
  const [year, month, day] = date.split("-");
  if (!month) return year;
  const name = MONTHS[Number(month) - 1];
  return day ? `${Number(day)} ${name} ${year}` : `${name} ${year}`;
}

/** Every dated event, oldest first, each tied to the place on the site that shows it. */
export function timeline(): (WorkEvent & { link?: string })[] {
  const fromProjects = projects.flatMap((project) =>
    project.events.map((event) => ({ ...event, link: projectHref(project) })),
  );
  const pad = (date: string) => (date.length === 4 ? `${date}-00-00` : date.length === 7 ? `${date}-00` : date);
  return [...milestones, ...fromProjects].sort((a, b) => pad(a.date).localeCompare(pad(b.date)));
}
