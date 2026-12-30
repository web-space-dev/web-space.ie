export const GET_LLMS_DATA_QUERY = `
query LlmsTxt {
  serviceCategories(first: 100) {
    nodes {
      name
      slug
      description
      services(first: 100) {
        nodes {
          title
          slug
          servicesFields {
            description
          }
        }
      }
    }
  }
  projects(first: 100) {
    nodes {
      title
      slug
      projectFields {
        content {
          ... on ProjectFieldsContentLargeTextAreaLayout {
            largeTextArea
          }
        }
      }
    }
  }
}
`;
