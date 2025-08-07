import { gql } from "graphql-request";
import { request } from "graphql-request";
import { Day } from "@/types/types";

const STRAPI_GRAPHQL_URL = process.env.NEXT_PUBLIC_STRAPI_GRAPHQL_URL || "http://localhost:1337/graphql";

export default async function getDayData(): Promise<Day[]> {
  const query = gql`
    query Days {
      days {
        date
        start_time
        end_time
        documentId
      }
    }
  `;

  try {
    const data = await request<{ days: Day[] }>(
      STRAPI_GRAPHQL_URL,
      query
    );
    return data?.days;
  } catch (error) {
    throw new Error(String(error));
  }
}