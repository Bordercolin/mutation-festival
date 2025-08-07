import { gql } from "graphql-request";
import { request } from "graphql-request";
import { Category } from "@/types/Category";

const STRAPI_GRAPHQL_URL =
  process.env.NEXT_PUBLIC_STRAPI_GRAPHQL_URL || "http://localhost:1337/graphql";

export default async function getCategoryData(): Promise<Category[]> {
  const query = gql`
    query Categories {
      categories(pagination: { limit: 100 }) {
        title
        documentId
      }
    }
  `;

  try {
    const data = await request<{ categories: Category[] }>(
      STRAPI_GRAPHQL_URL,
      query
    );
    return data?.categories;
  } catch (error) {
    throw new Error(String(error));
  }
}
