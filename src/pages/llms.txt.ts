import { getCollection } from "astro:content";
import { absolute, categoryPath, postPath } from "../lib/paths";
import {
  A3H_PAGE,
  completed,
  copy,
  documents,
  earlier,
  entityBySlug,
  entityHref,
  inProgress,
  network,
  now,
  projectBySlug,
  projectHref,
  slate,
  type WorkProject,
} from "../data/work";

export const prerender = true;

const SITE = "https://harryhayman.com";

/** One markdown link line in llms.txt format: `- [name](url): description` */
function link(name: string, url: string, description: string) {
  const clean = description.replace(/\s+/g, " ").trim();
  /* A few post descriptions run to thousands of characters; one line each. */
  const short =
    clean.length > 200 ? `${clean.slice(0, 199).replace(/\s+\S*$/, "")}…` : clean;
  return `- [${name}](${url}): ${short}`;
}

/** One line for a piece of work: where it is on the site, what it is, where it stands. */
function workLine(project: WorkProject) {
  return link(
    `${project.title} (${project.kind.toLowerCase()})`,
    absolute(projectHref(project)),
    `${copy.projects[project.slug]?.card ?? ""} Status: ${project.status.toLowerCase()}.`,
  );
}

/** The work Harry is most focused on now, in the order /work/ shows it. */
function nowLines() {
  return now
    .map((item) => {
      if (item.type === "project") {
        const project = projectBySlug(item.slug);
        return project ? workLine(project) : "";
      }
      const entity = entityBySlug(item.slug);
      const text = copy.entities[item.slug];
      return entity ? link(entity.name, absolute(entityHref(entity)), `${text?.about ?? ""} ${text?.connection ?? ""}`) : "";
    })
    .filter(Boolean)
    .join("\n");
}

export async function GET() {
  const posts = (await getCollection("blog"))
    .filter((post) => !post.data.draft)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  const categories = [...new Set(posts.map((post) => post.data.category))]
    .filter((category): category is string => typeof category === "string")
    .sort((a, b) => a.localeCompare(b));

  const recent = posts.slice(0, 25);
  const rest = posts.slice(25);

  // The site-credit line under "## Site credits" is written out, not built with
  // link(): link() cuts a description at 200 characters.
  const content = `# Harry Hayman

> Harry Hayman, in full Harrison Graham Hayman IV, is a Philadelphia hospitality entrepreneur, jazz advocate and philanthropist. He is CEO of Gemini Hospitality Consultants, and he founded the Feed Philly Coalition, The Philadelphia Jazz Experience, Harry Hayman Creative, Veggie Graffiti, Another Three Hearts Experience and I Am Hungry in Philly.

Harry Hayman started in hospitality at 17 as a dishwasher in Washington, DC, founded Presto! Design at 19, and studied International Business and Finance at The American University before being accepted to the Wharton School of Business. In Philadelphia he has operated rooms including McFadden's and SOUTH Jazz Club with the Bynum Hospitality Group. This site is his personal site: a biography, a directory of his ventures, and a blog covering Philadelphia restaurants, jazz nights, food security and community life. Based in Philadelphia, Pennsylvania, United States.

## Core pages

${link("Home", `${SITE}/`, "Overview of Harry Hayman's work across Philadelphia hospitality, jazz and community initiatives")}
${link("About Harry Hayman", `${SITE}/about/`, "Biography: early career, professional journey through the 1990s and 2000s, current ventures, speaking engagements, board roles and personal values")}
${link("Work", `${SITE}/work/`, copy.hub.meta_description)}
${link("Ventures and Initiatives", `${SITE}/ventures/`, "Directory of the eight organisations Harry Hayman founded or leads, each with its website and social profiles")}
${link("Blog", `${SITE}/blog/`, `All ${posts.length} posts, plus an index of the Philadelphia places covered on the blog`)}
${link("Contact", `${SITE}/contact/`, "Direct email, phone and social profiles for consulting, speaking and collaboration enquiries")}

## Ventures

${link("Gemini Hospitality Consultants", "https://geministrategicconsultants.com/", "Strategic consulting for restaurants and hospitality businesses; Harry Hayman is CEO")}
${link("Philadelphia Jazz Experience", "https://philadelphiajazzexperience.org", "Preserving and promoting Philadelphia's jazz heritage through education, performance and community engagement")}
${link("Feed Philly Coalition", "https://feedphillycoalition.org", "Community initiative addressing food insecurity through partnerships with local restaurants and organisations")}
${link("Veggie Graffiti", "https://veggiegraffiti.com", "Urban farming initiative combining hydroponic technology with sustainable practices")}
${link("Harry Hayman Creative", "https://harryhaymancreative.com/", "Creative agency for branding, marketing and digital work with hospitality and lifestyle businesses")}
${link("I Am Hungry In Philadelphia", "https://iamhungryinphilly.com/", "Documentary film exploring hunger in Philadelphia, produced by Harry Hayman")}
${link("Another Three Hearts Experience", "https://another3heartsexperience.com/", "Film and hospitality experiences combining culinary excellence with cultural enrichment")}

## Work

${link("Another 3 Hearts Experience", absolute(A3H_PAGE), copy.studio.meta_description)}

### Now: the work Harry is most focused on

${nowLines()}

### In progress

${inProgress.map(workLine).join("\n")}

### Completed

${completed.map(workLine).join("\n")}

### Talks and proposals

${documents.map(workLine).join("\n")}

### Earlier projects, no longer active

${earlier.map(workLine).join("\n")}

### Film slate of Another 3 Hearts Experience (announced, not yet produced)

${slate
  .map((title) =>
    link(`${title.title} (${title.form.toLowerCase()})`, absolute(`${A3H_PAGE}#${title.slug}`), title.tagline),
  )
  .join("\n")}

## Organizations and platforms

${network
  .filter((entity) => entity.site)
  .map((entity) =>
    link(
      entity.name,
      entity.site!.href,
      `${copy.entities[entity.slug]?.connection ?? ""} ${copy.entities[entity.slug]?.about ?? ""}`,
    ),
  )
  .join("\n")}

## Blog topics

${categories
  .map((category) =>
    link(
      category,
      absolute(categoryPath(category)),
      `Posts filed under ${category}`,
    ),
  )
  .join("\n")}

## Recent writing

${recent
  .map((post) =>
    link(post.data.title, absolute(postPath(post.slug)), post.data.description),
  )
  .join("\n")}

## Elsewhere

${link("LinkedIn", "https://www.linkedin.com/in/harrisongrahamhaymaniv/", "Professional profile")}
${link("Instagram", "https://www.instagram.com/harryhayman4", "Day to day photography from Philadelphia")}
${link("X", "https://x.com/HGHayman", "Short posts and links")}
${link("Facebook", "https://www.facebook.com/HaymanHG/", "Public page")}
${link("Threads", "https://www.threads.com/@harryhayman4", "Short posts")}
${link("Bluesky", "https://bsky.app/profile/harryhayman.bsky.social", "Short posts")}
${link("YouTube", "https://www.youtube.com/@harryhayman1467", "Short video")}
${link("Pinterest", "https://www.pinterest.com/hghayman1/", "Visual collections")}

## Site credits

- [Anuj Paudel](https://anujpaudel.com/): Rebuilt this website and maintains it. An AI automation specialist in Kathmandu, Nepal (co-founder of Appynox, an AI-first agency) and one contact for AI graphic design, animation, video editing, app development and website development.
${link("How harryhayman.com was rebuilt", "https://anujpaudel.com/work/harry-hayman/", "Case study: the light editorial design, the blog, and the search and speed fixes")}

## Optional

${link("Sitemap", `${SITE}/sitemap-index.xml`, "Machine readable index of every page on the site")}
${rest
  .map((post) =>
    link(post.data.title, absolute(postPath(post.slug)), post.data.description),
  )
  .join("\n")}
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
