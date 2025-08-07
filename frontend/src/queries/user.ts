import { ChangeUsername } from "@/types/User";

const baseUrl =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:1337/";

export const getUserByEmail = async (email: string) => {
  try {
    const response = await fetch(
      `${baseUrl}/api/users?filters[email][$eq]=${email}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
        },
      }
    );

    const data = await response.json();
    if (data.length === 0) {
      return null;
    }

    return data[0];
  } catch (error) {
    console.error("Error getting user by email:", error);
    throw error;
  }
};

export const updateUserName = async ({ id, username }: ChangeUsername) => {
  try {
    const response = await fetch(`${baseUrl}/api/users/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
      },
      body: JSON.stringify({ username }),
    });

    return response.json();
  } catch (error) {
    console.error("Error updating username:", error);
    throw error;
  }
};
