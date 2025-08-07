import { FooterResponse, FooterData } from "@/types/types";
import { gql } from "graphql-request";
import { request } from "graphql-request";

const STRAPI_GRAPHQL_URL =
  process.env.NEXT_PUBLIC_STRAPI_GRAPHQL_URL || "http://localhost:1337/graphql";

export default async function getFooterData(): Promise<FooterData> {
  const query = gql`
    query getFooter {
      footer {
        documentId
        Logo {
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
              createdAt
              updatedAt
              publishedAt
              provider_metadata
            }
          }
          ... on Error {
            code
            message
          }
        }
        navigation {
          ... on ComponentComponentsLink {
            id
            title
            openNewPage
            path
            show
          }
        }
        Contact {
          ... on ComponentTextDescription {
            id
            description
            componentName
          }
          ... on ComponentComponentsLink {
            id
            title
            openNewPage
            path
            show
          }
          ... on ComponentComponentsImage {
            image {
              url
              name
              documentId
            }
          }
        }
        Policies {
          ... on ComponentComponentsLink {
            id
            title
            openNewPage
            path
            show
          }
        }
        Sponsors {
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
        }
      }
    }
  `;

  const data: FooterResponse = await request(STRAPI_GRAPHQL_URL, query);

  // Transform raw data into `FooterData`
  return {
    documentId: data.footer.documentId,
    logo: data.footer.Logo[0].image,
    navigation: data.footer.navigation.map((nav) => ({
      ...nav,
      show: nav.show ?? false, // Ensure `show` is boolean
    })),
    contact: data.footer.Contact,
    policies: data.footer.Policies.map((policy) => ({
      ...policy,
      show: policy.show ?? false, // Ensure `show` is boolean
    })),
    sponsors: data.footer.Sponsors.map((item) => item.image),
  };
}
