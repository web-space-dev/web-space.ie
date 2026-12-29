export const GET_TEAM_QUERY = `
query Team {
  skillCategories {
    nodes {
      name
      description
      slug
      skills(first: 200) {
        nodes {
          title
          skillsFields {
            link
          }
          featuredImage {
            node {
              altText
              sourceUrl
            }
          }
        }
      }
    }
  }
}
`;
