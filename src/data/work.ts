/*
 * The Work section: every project, the organizations around Harry, and the
 * dated record behind both. One file so a new project is one new entry.
 *
 * Words live in work.copy.json (keyed by slug). Everything here is a fact:
 * a date, a role, a link, an image. Dates come from public records: domain
 * registries, the Internet Archive and each site's own page dates.
 *
 * To add a project: add its images under src/assets/work/<slug>/, add an
 * entry to `projects`, and add its words to work.copy.json. To add an
 * organization: add an entry to `network` and its two lines of copy.
 * Only link a site that is live and says what it is.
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
import iahLogo from "../assets/data/business_logo/i_am_hungry.jpg";
import rjrCover from "../assets/work/run-joe-run/cover.jpg";
import baseballCover from "../assets/work/every-great-baseball-player/cover.jpg";
import velvetMonogram from "../assets/work/velvet-riot/monogram.jpg";

export const PERSON_ID = "https://harryhayman.com/#person";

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
  /** YYYY, YYYY-MM or YYYY-MM-DD. */
  date: string;
  label: string;
  /** Where the date comes from, when it is a public record. */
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

export type WorkGroup = "Ventures and concepts" | "Film and animation" | "Books" | "Talks and proposals" | "Brand work";

export interface WorkProject {
  slug: string;
  title: string;
  subtitle?: string;
  kind: string;
  group: WorkGroup;
  /** Shown as written: "2025 to 2026". */
  years: string;
  /** ISO date the work began, for structured data. */
  started: string;
  status: string;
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
}

export const projects: WorkProject[] = [
  {
    slug: "elaines-garden",
    title: "Elaine's Garden",
    kind: "Venture concept",
    group: "Ventures and concepts",
    years: "2025 to 2026",
    started: "2025-11",
    status: "Proposed, in development",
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
    group: "Film and animation",
    years: "2023 to today",
    started: "2023-11",
    status: "In production",
    role: "Produced by Harry Hayman",
    schemaType: "Movie",
    schemaRole: "producer",
    cover: { src: iahLogo, alt: "Title mark of the documentary I Am Hungry: The Many Faces of Food Insecurity", fit: "contain" },
    sections: [
      { block: "film", heading: "The film" },
      { block: "animations", heading: "Three animated segments" },
    ],
    credits: [
      { role: "Producer", name: "Harry Hayman" },
      { role: "Director", name: "Kaloni Davis" },
      { role: "Story", name: "David J. Greenberg" },
      { role: "Production company", name: "Another 3 Hearts Experience", href: "https://another3heartsexperience.com/" },
    ],
    links: [{ label: "iamhungryinphilly.com", href: "https://iamhungryinphilly.com/" }],
    relatedPosts: [
      "harry-hayman-behind-the-scenes-of-building-a-documentary-on-hunger-and-whyy-it-matters",
      "harry-hayman-captures-raw-truth-on-north-philadelphia-streets-for-i-am-hungry-documentary",
    ],
    relatedNetwork: ["another-3-hearts-experience", "feed-philly-coalition"],
    events: [
      { date: "2023-11-13", label: "I Am Hungry in Philadelphia: the film's web address is registered", source: "Domain registry" },
      { date: "2024-05", label: "I Am Hungry in Philadelphia: the film's site is first archived online", source: "Internet Archive" },
      { date: "2025-10", label: "I Am Hungry in Philadelphia: work begins on three animated segments" },
      { date: "2026-01", label: "I Am Hungry in Philadelphia: the three animated segments are completed" },
    ],
    page: true,
  },
  {
    slug: "shamba-sawa",
    title: "Shamba Sawa",
    subtitle: "Food Access Initiative and mobile food factory",
    kind: "Initiative and product concept",
    group: "Ventures and concepts",
    years: "2026",
    started: "2026-06",
    status: "Initiative site live, mobile unit in concept",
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
    events: [
      { date: "2026-06-08", label: "Shamba Sawa Food Access Initiative: web address registered", source: "Domain registry" },
      { date: "2026-06-20", label: "Shamba Sawa Food Access Initiative: site goes online", source: "Site page dates" },
      { date: "2026-07", label: "Shamba Sawa: mobile hydroponic food factory concept drawn in six views" },
    ],
    page: true,
  },
  {
    slug: "planting-the-future",
    title: "Planting the Future",
    subtitle: "How Schools Can Lead the Local Food Revolution",
    kind: "Talk and presentation",
    group: "Talks and proposals",
    years: "2025",
    started: "2025-08",
    status: "Presented August 2025",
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
    group: "Talks and proposals",
    years: "2025",
    started: "2025-08",
    status: "Proposed August 2025",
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
  {
    slug: "a-brave-new-philadelphia",
    title: "A Brave New Philadelphia",
    kind: "Short film",
    group: "Film and animation",
    years: "2026",
    started: "2026-05",
    status: "Completed August 2026",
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
      { role: "Production", name: "Another 3 Hearts Experience", href: "https://another3heartsexperience.com/" },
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
    slug: "the-jungle-animated",
    title: "The Jungle Animated",
    kind: "Animated series concept",
    group: "Film and animation",
    years: "2022 to today",
    started: "2022-12",
    status: "In development",
    role: "Created by Harry Hayman",
    schemaType: "TVSeries",
    schemaRole: "creator",
    sections: [{ block: "series", heading: "The series" }],
    credits: [{ role: "Creator", name: "Harry Hayman" }],
    links: [{ label: "jungleanimated.com", href: "https://jungleanimated.com/" }],
    relatedPosts: [],
    relatedNetwork: ["the-jungle-animated", "another-3-hearts-experience"],
    events: [
      { date: "2022-12-19", label: "The Jungle Animated: web address registered", source: "Domain registry" },
      { date: "2023-12-14", label: "The Jungle Animated: site first archived online", source: "Internet Archive" },
      { date: "2024-03-25", label: "The Jungle Animated: site takes its current form", source: "Site page dates" },
    ],
    page: true,
  },
  {
    slug: "run-joe-run",
    title: "Run Joe Run",
    subtitle: "Meet the Everyday Superhero",
    kind: "Picture book",
    group: "Books",
    years: "2026",
    started: "2025-12",
    status: "Completed, not yet published",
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
    slug: "every-great-baseball-player",
    title: "Every Great Baseball Player Was Once a Beginner",
    kind: "Picture book",
    group: "Books",
    years: "2026",
    started: "2026-01",
    status: "Completed, not yet published",
    role: "Written by Harry Hayman",
    schemaType: "Book",
    schemaRole: "author",
    cover: { src: baseballCover, alt: "Cover of the picture book Every Great Baseball Player Was Once a Beginner, by Harry Hayman", fit: "contain" },
    sections: [{ block: "book", heading: "The book" }],
    credits: [{ role: "Author", name: "Harry Hayman" }],
    links: [],
    relatedPosts: [],
    relatedNetwork: ["another-3-hearts-experience"],
    events: [{ date: "2026-08", label: "Every Great Baseball Player Was Once a Beginner: picture book completed" }],
    page: true,
  },
  {
    slug: "velvet-riot",
    title: "The Velvet Riot Wig Co.",
    kind: "Brand identity",
    group: "Brand work",
    years: "2026",
    started: "2026-03",
    status: "Identity completed",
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
];

/* ------------------------------------------------------------------ */

export type NetworkGroup = "Organizations and brands" | "Platforms and initiatives" | "Also in the network";

export interface NetworkEntity {
  slug: string;
  name: string;
  group: NetworkGroup;
  /** Harry's tie, as a short label: Founder, Producer, Curator. */
  tie: string;
  /** Only a site that is live and says what it is. */
  site?: WorkLink;
  /** A public profile to link when the organization has no working site of its own. */
  profile?: WorkLink;
  /** Public record of the organization's own site. Each value is YYYY, YYYY-MM or YYYY-MM-DD. */
  online?: {
    /** Domain registry: when the linked web address was registered. */
    registered?: string;
    /** Internet Archive: the first saved copy of the linked site. */
    firstArchived?: string;
    /** The site's own page dates: its oldest page. */
    pagesFrom?: string;
    /** The site's own page dates or sitemap: the newest change found. */
    updated?: string;
  };
  /** A project page on this site about it. */
  project?: string;
  schemaType: "Organization" | "NGO" | "Restaurant" | "WebSite" | "CreativeWork" | "LocalBusiness";
  /** founder / member / none: how the Organization node points back at Harry. */
  schemaTie?: "founder" | "member";
}

export const network: NetworkEntity[] = [
  {
    slug: "feed-philly-coalition",
    name: "Feed Philly Coalition",
    group: "Organizations and brands",
    tie: "Founder",
    site: { label: "feedphillycoalition.org", href: "https://feedphillycoalition.org/" },
    online: { registered: "2022-07-22", firstArchived: "2024-06-28" },
    schemaType: "NGO",
    schemaTie: "founder",
  },
  {
    slug: "philadelphia-jazz-experience",
    name: "The Philadelphia Jazz Experience",
    group: "Organizations and brands",
    tie: "Founder",
    site: { label: "philadelphiajazzexperience.org", href: "https://philadelphiajazzexperience.org/" },
    online: { registered: "2017-08-22", firstArchived: "2018-11-08", updated: "2026-02" },
    schemaType: "NGO",
    schemaTie: "founder",
  },
  {
    slug: "gemini-strategic-consultants",
    name: "Gemini Strategic Consultants",
    group: "Organizations and brands",
    tie: "Founder",
    site: { label: "geministrategicconsultants.com", href: "https://www.geministrategicconsultants.com/" },
    online: { registered: "2025-06-23", firstArchived: "2025-07-10", updated: "2026-11" },
    schemaType: "Organization",
    schemaTie: "founder",
  },
  {
    slug: "i-am-hungry-in-philadelphia",
    name: "I Am Hungry in Philadelphia",
    group: "Organizations and brands",
    tie: "Producer",
    site: { label: "iamhungryinphilly.com", href: "https://iamhungryinphilly.com/" },
    online: { registered: "2023-11-13", firstArchived: "2024-05" },
    project: "i-am-hungry-in-philadelphia",
    schemaType: "CreativeWork",
  },
  {
    slug: "another-3-hearts-experience",
    name: "Another 3 Hearts Experience",
    group: "Organizations and brands",
    tie: "Creator",
    site: { label: "another3heartsexperience.com", href: "https://another3heartsexperience.com/" },
    online: { registered: "2024-01-02", firstArchived: "2024-09-11" },
    schemaType: "Organization",
    schemaTie: "founder",
  },
  {
    slug: "concrete-greens",
    name: "Concrete Greens",
    group: "Organizations and brands",
    tie: "Venture he leads",
    profile: { label: "Concrete Greens on LinkedIn", href: "https://www.linkedin.com/company/concrete-greens/" },
    schemaType: "Organization",
  },
  {
    slug: "harry-hayman-creative",
    name: "Harry Hayman Creative",
    group: "Organizations and brands",
    tie: "His creative studio",
    profile: { label: "Harry Hayman Creative on LinkedIn", href: "https://www.linkedin.com/company/harryhaymancreative/" },
    schemaType: "Organization",
    schemaTie: "founder",
  },
  {
    slug: "harry-hayman-philadelphia",
    name: "Harry Hayman Philadelphia",
    group: "Organizations and brands",
    tie: "His Philadelphia profile",
    site: { label: "harryhaymanphiladelphia.com", href: "https://harryhaymanphiladelphia.com/" },
    online: { registered: "2022-11-29", updated: "2026-09" },
    schemaType: "WebSite",
  },
  {
    slug: "harry-hayman-travels",
    name: "Harry Hayman Travels",
    group: "Organizations and brands",
    tie: "His travel journal",
    site: { label: "harryhaymantravels.com", href: "https://harryhaymantravels.com/" },
    online: { registered: "2024-09-20", firstArchived: "2025-01-27" },
    schemaType: "WebSite",
  },
  {
    slug: "south",
    name: "SOUTH Restaurant and Jazz Club",
    group: "Organizations and brands",
    tie: "Director of Operations, Bynum Hospitality Group",
    site: { label: "southjazzkitchen.com", href: "https://www.southjazzkitchen.com/" },
    online: { registered: "2018-02-07", firstArchived: "2018-04-03", updated: "2026-10" },
    schemaType: "Restaurant",
  },
  {
    slug: "philadelphia-food-economy",
    name: "Philadelphia Food Economy",
    group: "Platforms and initiatives",
    tie: "Platform he leads",
    site: { label: "philadelphiafoodeconomy.com", href: "https://www.philadelphiafoodeconomy.com/" },
    online: { registered: "2024-10-15", firstArchived: "2025-07-12", updated: "2026-12" },
    schemaType: "WebSite",
  },
  {
    slug: "shamba-sawa-food-access-initiative",
    name: "Shamba Sawa Food Access Initiative",
    group: "Platforms and initiatives",
    tie: "Initiative in his network",
    site: { label: "shambasawafoodaccessinitiative.org", href: "https://shambasawafoodaccessinitiative.org/" },
    online: { registered: "2026-06-08", updated: "2026-06" },
    project: "shamba-sawa",
    schemaType: "NGO",
  },
  {
    slug: "green-soul-gardens",
    name: "Green Soul Gardens",
    group: "Platforms and initiatives",
    tie: "His living-wall venture",
    site: { label: "greensoulgardens.com", href: "https://greensoulgardens.com/" },
    online: { pagesFrom: "2021-11", updated: "2025-12" },
    schemaType: "Organization",
  },
  {
    slug: "no-ads-only-art",
    name: "No Ads! Only Art!",
    group: "Platforms and initiatives",
    tie: "Curator",
    site: { label: "noadsonlyartphilly.com", href: "https://noadsonlyartphilly.com/" },
    online: { registered: "2026-09-20", firstArchived: "2026-09-21", updated: "2026-10" },
    schemaType: "CreativeWork",
  },
  {
    slug: "the-jungle-animated",
    name: "The Jungle Animated",
    group: "Platforms and initiatives",
    tie: "Creator",
    site: { label: "jungleanimated.com", href: "https://jungleanimated.com/" },
    online: { registered: "2022-12-19", firstArchived: "2023-12-14", updated: "2024-03" },
    project: "the-jungle-animated",
    schemaType: "CreativeWork",
  },
  {
    slug: "harmony-touch-home-care",
    name: "Harmony Touch Home Care",
    group: "Also in the network",
    tie: "In his network",
    site: { label: "harmonytouchhomecare.com", href: "https://www.harmonytouchhomecare.com/" },
    online: { registered: "2025-06-30" },
    schemaType: "LocalBusiness",
  },
];

/* Dated events that belong to an organization or to Harry rather than to one project. */
export const milestones: WorkEvent[] = [
  {
    date: "2017-04",
    label: "Executive director of the first Philadelphia Jazz Festival, 23 to 30 April 2017",
    source: "DownBeat, 27 April 2017",
    href: "https://downbeat.com/news/detail/carrington-cohen-push-jazz-forward-in-philly",
  },
  { date: "2017-08-22", label: "The Philadelphia Jazz Experience: web address registered", source: "Domain registry" },
  { date: "2019-04-16", label: "Feed Philly Coalition: first web address registered", source: "Domain registry" },
  { date: "2020-01-20", label: "harryhayman.com registered", source: "Domain registry" },
  { date: "2020-07", label: "harryhayman.com first archived online", source: "Internet Archive" },
  { date: "2022-07-22", label: "Feed Philly Coalition: feedphillycoalition.org registered", source: "Domain registry" },
  { date: "2024-01-02", label: "Another 3 Hearts Experience: web address registered", source: "Domain registry" },
  { date: "2024-10-15", label: "Philadelphia Food Economy: web address registered", source: "Domain registry" },
  { date: "2025-06-23", label: "Gemini Strategic Consultants: the firm's new name goes online", source: "Domain registry" },
  { date: "2026-05", label: "Philadelphia Food Economy: rebuilt as a public platform for the city's food system", source: "Site page dates" },
  { date: "2026-09-20", label: "No Ads! Only Art!: the exhibition's site is registered", source: "Domain registry" },
];

/* ------------------------------------------------------------------ */

export interface WorkCopy {
  hub: { title: string; lede: string; meta_description: string; projects_intro: string; network_intro: string; timeline_intro: string };
  projects: Record<string, { card: string; meta_description?: string; lede?: string; blocks?: Record<string, string[]> }>;
  entities: Record<string, { about: string; connection: string }>;
}

export const copy = copyJson as WorkCopy;

export const workPath = (slug: string) => `/work/${slug}/`;
export const networkAnchor = (slug: string) => `/work/#${slug}`;
export const projectBySlug = (slug: string) => projects.find((project) => project.slug === slug);
export const entityBySlug = (slug: string) => network.find((entity) => entity.slug === slug);

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2026-06-20" -> "20 June 2026", "2026-06" -> "June 2026", "2026" -> "2026". */
export function formatDate(date: string): string {
  const [year, month, day] = date.split("-");
  if (!month) return year;
  const name = MONTHS[Number(month) - 1];
  return day ? `${Number(day)} ${name} ${year}` : `${name} ${year}`;
}

/** Every dated event, oldest first, each tied to its project page when it has one. */
export function timeline(): (WorkEvent & { project?: string })[] {
  const fromProjects = projects.flatMap((project) =>
    project.events.map((event) => ({ ...event, project: project.page ? project.slug : undefined })),
  );
  const pad = (date: string) => (date.length === 4 ? `${date}-00-00` : date.length === 7 ? `${date}-00` : date);
  return [...milestones, ...fromProjects].sort((a, b) => pad(a.date).localeCompare(pad(b.date)));
}
