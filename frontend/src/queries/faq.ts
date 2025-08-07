import { gql } from "graphql-request";
import { request } from "graphql-request";
import { FaqItem } from "@/types/types";




const STRAPI_GRAPHQL_URL = process.env.NEXT_PUBLIC_STRAPI_GRAPHQL_URL || "http://localhost:1337/graphql";



export default async function getFaqData(): Promise<FaqItem[]> {
  const query = gql`
    query Faqs {
      faqs {
        question
        answer
        documentId
      }
    }
  `;

  try {
    const data = await request<{ faqs: FaqItem[] }>(STRAPI_GRAPHQL_URL, query);
    return data?.faqs;
  } catch (error) {
    throw new Error(String(error));
  }
}