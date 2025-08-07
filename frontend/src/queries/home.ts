import { gql } from "graphql-request";
import { request } from "graphql-request";
import { HomePageData } from "@/types/types";

const STRAPI_GRAPHQL_URL =
  process.env.NEXT_PUBLIC_STRAPI_GRAPHQL_URL || "http://localhost:1337/graphql";

export default async function getHomeData(): Promise<HomePageData> {
  const query = gql`
    query getHomePage {
      homePage {
        About_us {
          ... on ComponentSectionTextSection {
            id
            title
            content
            outline {
              id
              section_outline
            }
          }
        }
        documentId
        hero {
          ... on ComponentTextHeading {
            id
            heading
            componentName
          }
          ... on ComponentTextDescription {
            id
            description
            componentName
          }
          ... on ComponentComponentsImage {
            id
            image {
              documentId
              name
              alternativeText
              caption
              width
              height
              formats
              hash
              ext
              mime
              size
              url
              previewUrl
              provider
              provider_metadata
              createdAt
              updatedAt
              publishedAt
            }
          }
          ... on ComponentTextSecondLineHeading {
            id
            title
            componentName
          }
          ... on ComponentTextHeadingLocationLine {
            id
            text
            componentName
          }
          ... on ComponentComponentsCta {
            id
            title
            type
            path
            openNewPage
          }
        }
      }
    }
  `;

  const response = await request<HomePageData>(STRAPI_GRAPHQL_URL, query);
  return response;
}
