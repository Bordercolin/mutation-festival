import { gql } from "graphql-request";
import { request } from "graphql-request";
import { Location } from "@/types/types";

const STRAPI_GRAPHQL_URL = process.env.NEXT_PUBLIC_STRAPI_GRAPHQL_URL || "http://localhost:1337/graphql";

export default async function getLocationData(): Promise<Location[]> {
  const query = gql`
    query Locations{
      locations (pagination: { limit: 100 }) {
        title
        documentId
      }
    }
  `;

  try {
    const data = await request<{ locations: Location[] }>(STRAPI_GRAPHQL_URL, query);
    return data?.locations;
  } catch (error) {
    throw new Error(String(error));
  }
}