import { gql } from "graphql-request";
import { request } from "graphql-request";
import { NavigationData } from "@/types/types";

const STRAPI_GRAPHQL_URL =
  process.env.NEXT_PUBLIC_STRAPI_GRAPHQL_URL || "http://localhost:1337/graphql";

export default async function getNavigationData(): Promise<NavigationData> {
  const query = gql`
    query getNavigation {
      navigationBar {
        documentId
        navigation {
          logo {
            image {
              url
              name
              documentId
            }
          }
          navigation_link {
            title
            path
            id
          }
          outline
        }
      }
    }
  `;

  try {
    const response = await request<NavigationData>(STRAPI_GRAPHQL_URL, query);
    return response;
  } catch (error) {
    throw new Error("Error fetching navigation data");
  }
}
