import { IServiceData, IServicesData } from "@/interfaces/service";
import { IHomePage, SkillCategoriesNode } from "../interfaces/home";
import { IPageData } from "../interfaces/page";
import { IProjectData, IProjectsData } from "../interfaces/project";
import { ISiteData } from "../interfaces/site";
import { GET_HOME_DATA_QUERY } from "./queries/home";
import { GET_LLMS_DATA_QUERY } from "./queries/llms";
import { GET_PAGE_DATA_QUERY } from "./queries/page";
import { GET_PROJECT_DATA_QUERY } from "./queries/project";
import { GET_PROJECTS_DATA_QUERY } from "./queries/projects";
import { GET_SERVICES_DATA_QUERY } from "./queries/services";
import { GET_SITE_DATA_QUERY } from "./queries/site";
import { GET_TEAM_QUERY } from "./queries/team";
import { GET_SERVICE_DATA_QUERY } from "./queries/service";
import { IServiceCategoryData } from "@/interfaces/serviceCategory";
import { GET_SERVICE_CATEGORIES_DATA_QUERY } from "./queries/serviceCategories";
import { GET_SERVICE_CATEGORY_DATA_QUERY } from "./queries/serviceCategory";

const API_URL = process.env.WORDPRESS_API_URL;

async function fetchAPI(query = "", { variables }: Record<string, any> = {}) {
  const headers = { "Content-Type": "application/json" };

  // WPGraphQL Plugin must be enabled
  const res = await fetch(API_URL, {
    headers,
    method: "POST",
    body: JSON.stringify({
      query,
      variables,
    }),
  });

  const json = await res.json();

  if (json.errors) {
    console.error(json.errors);
    throw new Error(
      `Failed to fetch API: ${json.errors.map(({ message }) => message).join("; ")}`,
    );
  }
  return json.data;
}

// WordPress returns an error, not null, when a page or category doesn't exist.
// Only that error becomes null: anything else still throws, so an outage
// keeps the last good page instead of turning it into a 404.
async function fetchBySlug(query: string, slug: string) {
  try {
    return await fetchAPI(query, { variables: { slug } });
  } catch (error) {
    if (/No .+ found for this slug/.test(error.message)) return null;
    throw error;
  }
}

export async function getAllProjectsWithSlug() {
  const data = await fetchAPI(`
    {
      projects(first: 10000) {
        edges {
          node {
            slug
          }
        }
      }
    }
  `);
  return data?.projects;
}

export async function getAllPagesWithSlug() {
  const data = await fetchAPI(`
  {
    pages(where: {notIn: ["cG9zdDo5", "cG9zdDo0NA=="]}, first: 10000) {
      edges {
        node {
          slug
        }
      }
    }
  }
  `);
  return data?.pages;
}

export async function getAllServiceCategoriesWithSlug() {
  const data = await fetchAPI(`
  {
    serviceCategories(first: 10000) {
      edges {
        node {
          slug
        }
      }
    }
  }
  `);
  return data?.serviceCategories;
}

export async function getAllServicesWithSlug() {
  const data = await fetchAPI(`
  {
    services(first: 10000) {
      edges {
        node {
          slug
          serviceCategories {
            edges {
              node {
                slug
              }
            }
          }
        }
      }
    }
  }
  `);
  return data?.services;
}

// Everything llms.txt lists
export async function getLlmsData() {
  return fetchAPI(GET_LLMS_DATA_QUERY);
}

export async function getSiteData(): Promise<ISiteData> {
  const data = await fetchAPI(GET_SITE_DATA_QUERY);

  return data;
}

export async function getHomeData(): Promise<IHomePage> {
  const data = await fetchAPI(GET_HOME_DATA_QUERY);

  return data;
}

// The same "people" list the homepage team section uses
export async function getTeamData(): Promise<SkillCategoriesNode | null> {
  const data = await fetchAPI(GET_TEAM_QUERY);

  return (
    data.skillCategories.nodes.find(({ slug }) => slug === "people") ?? null
  );
}

export async function getProjectsData(): Promise<IProjectsData> {
  const data = await fetchAPI(GET_PROJECTS_DATA_QUERY);

  return data;
}

export async function getServiceCategoriesData(): Promise<IServiceCategoryData> {
  const data = await fetchAPI(GET_SERVICE_CATEGORIES_DATA_QUERY);

  return data;
}

export async function getServiceCategoryData(
  slug: string,
): Promise<IServiceCategoryData> {
  return fetchBySlug(GET_SERVICE_CATEGORY_DATA_QUERY, slug);
}

export async function getServicesData(): Promise<IServicesData> {
  const data = await fetchAPI(GET_SERVICES_DATA_QUERY);

  return data;
}

export async function getServiceData(slug: string): Promise<IServiceData> {
  const data = await fetchAPI(GET_SERVICE_DATA_QUERY, {
    variables: {
      slug,
    },
  });

  return { service: data.serviceBy };
}

export async function getProjectAndMoreProjects(
  slug: string,
): Promise<IProjectData> {
  const data = await fetchAPI(GET_PROJECT_DATA_QUERY, {
    variables: {
      slug,
    },
  });

  // Filter out the main project
  data.projects.nodes = data.projects.nodes.filter(
    (node) => node.slug !== slug,
  );
  // If there are still 3 projects, remove the last one
  if (data.projects.nodes.length > 2) data.projects.nodes.pop();

  return { project: data.projectBy, projects: data.projects };
}

export async function getPageData(slug: string): Promise<IPageData> {
  return fetchBySlug(GET_PAGE_DATA_QUERY, slug);
}
