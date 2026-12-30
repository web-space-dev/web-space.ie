import { getLlmsData } from "../lib/api";
import { DEFAULT_DESCRIPTION, toMetaDescription } from "../lib/seo";

const BASE_URL = "https://web-space.ie";

const toLink = (title: string, path: string, description?: string | null) => {
  const text = toMetaDescription(description);
  return `- [${title}](${BASE_URL}${path})${text ? `: ${text}` : ""}`;
};

// A plain-text guide to the site for AI tools, built from the CMS (llmstxt.org)
function generateLlmsTxt({ serviceCategories, projects }) {
  const services = serviceCategories.nodes.flatMap((category) => [
    toLink(category.name, `/services/${category.slug}`, category.description),
    ...(category.services?.nodes ?? []).map((service) =>
      toLink(
        service.title,
        `/services/${category.slug}/${service.slug}`,
        service.servicesFields?.description,
      ),
    ),
  ]);

  const projectLinks = projects.nodes.map((project) =>
    toLink(
      project.title,
      `/projects/${project.slug}`,
      project.projectFields?.content?.find((item) => item.largeTextArea)
        ?.largeTextArea,
    ),
  );

  return `# WEB Space

> ${DEFAULT_DESCRIPTION}

- Also written as WebSpace or Web Space
- Based in Dublin, Ireland
- Started in April 2016 by Eoan O'Dea

## Services

${services.join("\n")}

## Projects

${projectLinks.join("\n")}

## About

${toLink("About WEB Space", "/about", "Who we are, how we work and how we started.")}
${toLink("Hosting and maintenance terms", "/hosting-maintenance-sla", "What hosting and maintenance clients can expect.")}
`;
}

function LlmsTxt() {
  // getServerSideProps sends the file
}

export async function getServerSideProps({ res }) {
  try {
    const text = generateLlmsTxt(await getLlmsData());

    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader(
      "Cache-Control",
      "public, s-maxage=3600, stale-while-revalidate=86400",
    );
    res.write(text);
    res.end();
  } catch (error) {
    console.error(error);
    res.statusCode = 500;
    res.end("Error generating llms.txt");
  }

  return { props: {} };
}

export default LlmsTxt;
