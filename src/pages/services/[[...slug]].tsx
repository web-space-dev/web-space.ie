import { GetStaticProps, GetStaticPaths } from "next";
import Layout from "../../components/layout";
import {
  getServiceCategoryData,
  getAllServiceCategoriesWithSlug,
  getServiceCategoriesData,
  getSiteData,
  getServiceData,
  getAllServicesWithSlug,
} from "../../lib/api";
import { ISiteData } from "../../interfaces/site";
import { IServiceCategoryData } from "../../interfaces/serviceCategory";
import { IServiceData } from "../../interfaces/service";
import { useRouter } from "next/router";
import { ServiceCategoryList } from "../../components/service/serviceCategoryList";
import { ServiceCategoryDetail } from "../../components/service/serviceCategoryDetail";
import ServicesBody from "../../components/service/content";

interface ICategoryProps {
  siteData: ISiteData;
  pageData: IServiceCategoryData | IServiceData;
  isDetailView?: boolean;
}

export default function Services({ siteData, pageData }: ICategoryProps) {
  const router = useRouter();
  const slug = router.query.slug as string[] | undefined;
  const isServiceDetail = slug && slug.length === 2;
  const isCategoryDetail = slug && slug.length === 1;
  const servicesPageDescription =
    "WordPress engineering, custom booking systems, product and MVP development, and technical training from WEB Space, an Irish technical team.";

  // Service detail view - /services/[category]/[service]
  if (isServiceDetail) {
    const serviceData = pageData as IServiceData;

    return (
      <Layout
        pageTitle={serviceData.service.title}
        pageDescription={serviceData.service.servicesFields?.description}
        siteData={siteData}
      >
        <ServicesBody content={serviceData.service.servicesFields.content} />
      </Layout>
    );
  }

  // Category detail view - /services/[category]
  if (isCategoryDetail) {
    const categoryData = (pageData as IServiceCategoryData)
      .serviceCategoryBySlug;

    return (
      <Layout
        pageTitle={categoryData.name}
        pageDescription={categoryData.description || servicesPageDescription}
        siteData={siteData}
      >
        <ServiceCategoryDetail categoryData={categoryData} />
      </Layout>
    );
  }

  // List view - all service categories at /services
  const categories =
    (pageData as IServiceCategoryData).serviceCategories?.nodes || [];

  return (
    <Layout
      pageTitle="Services"
      pageDescription={servicesPageDescription}
      siteData={siteData}
    >
      <ServiceCategoryList categories={categories} />
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const allCategories = await getAllServiceCategoriesWithSlug();
  const allServices = { edges: [] }; //await getAllServicesWithSlug();

  const paths = [
    // Root /services route (no slug)
    {
      params: {
        slug: [],
      },
    },
    // Individual category routes
    ...allCategories.edges.map((edge) => ({
      params: {
        slug: [edge.node.slug],
      },
    })),
    // Individual service routes (category/service)
    ...allServices.edges.flatMap(
      (serviceEdge) =>
        serviceEdge.node.serviceCategories?.edges.map((categoryEdge) => ({
          params: {
            slug: [categoryEdge.node.slug, serviceEdge.node.slug],
          },
        })) || [],
    ),
  ];

  return {
    paths,
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const slug = (params?.slug as string[] | undefined) ?? [];
  const [categorySlug, serviceSlug] = slug;
  const notFound = { notFound: true as const, revalidate: 10 };

  if (slug.length > 2) return notFound;

  let pageData: IServiceCategoryData | IServiceData;

  if (serviceSlug) {
    // Service detail view - only valid under a category the service belongs to
    const serviceData = await getServiceData(serviceSlug);
    const inCategory = serviceData.service?.serviceCategories?.edges.some(
      ({ node }) => node.slug === categorySlug,
    );
    if (!inCategory) return notFound;
    pageData = serviceData;
  } else if (categorySlug) {
    // Category detail view
    const categoryData = await getServiceCategoryData(categorySlug);
    if (!categoryData?.serviceCategoryBySlug) return notFound;
    pageData = categoryData;
  } else {
    // List view - all categories
    pageData = await getServiceCategoriesData();
  }

  const siteData = await getSiteData();

  return {
    props: { siteData, pageData },
    revalidate: 10,
  };
};
