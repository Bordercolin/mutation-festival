import { gql } from "graphql-request";
import { request } from "graphql-request";
import { NewsData } from "@/types/News";

const STRAPI_GRAPHQL_URL =
  process.env.NEXT_PUBLIC_STRAPI_GRAPHQL_URL || "http://localhost:1337/graphql";

export default async function getNewsData(): Promise<NewsData[]> {
  const query = gql`
    query getNewsData {
      newsItems {
        documentId
        image {
          name
          url
          documentId
        }
        title
        description
      }
    }
  `;

  try {
    const response = await request<{ newsItems: NewsData[] }>(
      STRAPI_GRAPHQL_URL,
      query
    );
    return response.newsItems;
  } catch (error) {
    throw new Error("Error fetching news data");
  }
}

export async function getNewsById(newsId: string): Promise<NewsData> {
  const query = gql`
    query getNewsById($newsId: ID!) {
      newsItem(documentId: $newsId) {
        documentId
        image {
          name
          url
          documentId
        }
        title
        description
      }
    }
  `;

  try {
    const response = await request<{ newsItem: NewsData }>(
      STRAPI_GRAPHQL_URL,
      query,
      { newsId }
    );
    return response.newsItem;
  } catch (error) {
    throw new Error("Error fetching news data");
  }
}
