import { Program } from "@/types/Program";
import { gql } from "graphql-request";
import { request } from "graphql-request";

const STRAPI_GRAPHQL_URL =
  process.env.NEXT_PUBLIC_STRAPI_GRAPHQL_URL || "http://localhost:1337/graphql";

const formatTime = (time: string): string => {
  return time.slice(0, 5); // Extract the first 5 characters (e.g., "11:00")
};

export const getProgramData = async (): Promise<Program[]> => {
  const query = gql`
    query Programs {
      programs(pagination: { limit: 100 }) {
        end_time
        start_time
        title
        location {
          title
        }
        attendance_type {
          name
          documentId
        }
        categories {
          documentId
          title
        }
        description
        documentId
        images {
          url
        }
        day {
          date
          documentId
        }
      }
    }
  `;

  try {
    const data = await request<{ programs: Program[] }>(
      STRAPI_GRAPHQL_URL,
      query
    );

    // Format the time fields
    const formattedPrograms = data.programs.map((program) => ({
      ...program,
      start_time: formatTime(program.start_time),
      end_time: formatTime(program.end_time),
    }));
    return formattedPrograms;
  } catch (error) {
    throw new Error(String(error));
  }
};

export const getProgramById = async (documentId: string): Promise<Program> => {
  const query = gql`
    query Program($documentId: ID!) {
      program(documentId: $documentId) {
        title
        start_time
        end_time
        images {
          url
        }
        featured_image {
          url
        }
        location {
          title
          documentId
        }
        attendance_type {
          name
          documentId
        }
        categories {
          documentId
          title
        }
        description
        documentId
        day {
          date
          documentId
        }
      }
    }
  `;

  try {
    const data = await request<{ program: Program }>(
      STRAPI_GRAPHQL_URL,
      query,
      { documentId }
    );
    const formattedProgram = {
      ...data.program,
      start_time: formatTime(data.program.start_time),
      end_time: formatTime(data.program.end_time),
    };
    return formattedProgram;
  } catch (error) {
    throw new Error(String(error));
  }
};
