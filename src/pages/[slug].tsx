import { GetStaticPaths, GetStaticProps } from "next";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import { PageBySlug } from "../interfaces/page";
import { ISiteData } from "../interfaces/site";
import { SkillCategoriesNode } from "../interfaces/home";
import {
  getAllPagesWithSlug,
  getPageData,
  getSiteData,
  getTeamData,
} from "../lib/api";
import Team from "../components/home/team";
import { GridContainer } from "../components/global/grid/gridContainer";
import { Row } from "../components/global/grid/Row";
import { Col } from "../components/global/grid/Col";
import PageBody from "../components/page/content";
import { toMetaDescription } from "../lib/seo";
import styled from "@emotion/styled";
import { getRemSize } from "../styles/globalCss";
import { breakpoints, dimensions } from "../styles/variables";

interface IProject {
  siteData: ISiteData;
  page: PageBySlug;
  team: SkillCategoriesNode | null;
}
const StyledTitle = styled.h1`
  font-size: ${getRemSize(dimensions.textSizes.xLarge.desktop)};
  margin: 200px 0px 140px 32px;
  @media all and (max-width: ${breakpoints.md}px) {
    font-size: ${getRemSize(dimensions.headingSizes.display2.mobile)};
    margin: 120px 0;
  }
`;
export default function Project({ siteData, page, team }: IProject) {
  const intro = page.pageFields.content?.find((item) => item.subHeroLargeText);

  return (
    <Layout
      pageTitle={page.title}
      pageDescription={toMetaDescription(intro?.subHeroLargeText)}
      siteData={siteData}
    >
      <GridContainer>
        <Row>
          <Col span={12}>
            <StyledTitle>{page.title}</StyledTitle>
            <PageBody content={page.pageFields.content} />
          </Col>
        </Row>
      </GridContainer>
      {team && <Team skillCategory={team} />}
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const slug = typeof params.slug === "string" ? params.slug : params.slug[0];
  const pageData = await getPageData(slug);

  if (!pageData?.pageBySlug) {
    return { notFound: true, revalidate: 10 };
  }

  const siteData = await getSiteData();
  const team = slug === "about" ? await getTeamData() : null;

  return {
    props: {
      siteData,
      page: pageData.pageBySlug,
      team,
    },
    revalidate: 10,
  };
};

export const getStaticPaths: GetStaticPaths = async () => {
  const allPages = await getAllPagesWithSlug();

  return {
    paths: allPages.edges.map(({ node }) => `/${node.slug}`) || [],
    fallback: "blocking",
  };
};
