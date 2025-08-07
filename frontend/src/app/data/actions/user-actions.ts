"use server";
import { z } from "zod";
import { StrapiErrorsT } from "@/types/StrapiErrors";
import { updateUserName } from "@/queries/user";
import { getUserMeLoader } from "../services/get-user-me-loader";

interface AuthState {
  zodErrors: Record<string, string[]> | null;
  strapiErrors: StrapiErrorsT | null;
  message: string | null;
  error: string | null;
}

const schemaUsername = z.object({
  username: z
    .string()
    .min(3, {
      message: "Username must be at least 3 characters",
    })
    .max(100, {
      message: "Username must be at most 100 characters",
    }),
});

export async function changeUsernameAction(
  prevState: AuthState,
  formData: FormData
): Promise<AuthState> {
  prevState = {
    ...prevState,
    zodErrors: null,
    strapiErrors: null,
    message: "",
    error: "",
  };
  const validatedFields = schemaUsername.safeParse({
    username: formData.get("username"),
  });

  if (!validatedFields.success) {
    return {
      ...prevState,
      zodErrors: validatedFields.error.flatten().fieldErrors,
      message: "Missing Fields. Failed to Login.",
    };
  }

  const user = await getUserMeLoader();

  const userData = {
    id: user.data.id,
    username: validatedFields.data.username,
  };

  const responseData = await updateUserName(userData);

  if (!responseData) {
    return {
      ...prevState,
      strapiErrors: responseData.error,
      zodErrors: null,
      message: "Oops! Something went wrong. Please try again.",
    };
  }

  if (responseData.error) {
    return {
      ...prevState,
      strapiErrors: responseData.error,
      zodErrors: null,
      message: "Failed to Login.",
    };
  }
  return responseData;
}
