import { gql } from "graphql-request";
import { request } from "graphql-request";
import { Attendance } from "@/types/Attendance";

const STRAPI_GRAPHQL_URL =
  process.env.NEXT_PUBLIC_STRAPI_GRAPHQL_URL || "http://localhost:1337/graphql";

export const getAttendenceTypes = async (): Promise<Attendance[]> => {
  const query = gql`
    query AttendanceTypes {
      attendanceTypes(pagination: { limit: 100 }) {
        documentId
        name
      }
    }
  `;

  try {
    const data = await request<{ attendanceTypes: Attendance[] }>(
      STRAPI_GRAPHQL_URL,
      query
    );
    return data?.attendanceTypes;
  } catch (error) {
    throw new Error(String(error));
  }
};
