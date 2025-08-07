import { ArtistAccountTemplate } from "@/app/components/templates/artist-account-template";
import { getStrapiURL } from "@/lib/utils";
import nodemailer from "nodemailer";

interface RegisterUserProps {
  password: string;
  username: string;
  confirmPassword: string;
  email: string;
}

interface LoginUserProps {
  identifier: string;
  password: string;
}

const transporter = nodemailer.createTransport({
  host: "sandbox.smtp.mailtrap.io",
  port: 587,
  auth: {
    user: process.env.MAILTRAP_USER,
    pass: process.env.MAILTRAP_PASS,
  },
  logger: true,
  debug: true,
});

const strapiBaseUrl = getStrapiURL();
const baseUrl = process.env.NEXT_PUBLIC_API_URL;
export async function registerUserService(userData: RegisterUserProps) {
  const url = new URL("/api/auth/local/register", strapiBaseUrl);

  const { password, username, email } = userData;
  const dataToSend = { password, username, email };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dataToSend),
    });

    return response.json();
  } catch (error) {
    console.error("Registration Service Error:", error);
    throw error;
  }
}

export async function loginUserService(userData: LoginUserProps) {
  const url = new URL("/api/auth/local", strapiBaseUrl);
  const me = new URL("/api/users/me?populate=*", strapiBaseUrl);
  try {
    // Authenticate user and retrieve JWT
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ...userData }),
    });
    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(responseData.error?.message || "Login failed");
    }

    const { jwt } = responseData;

    // Fetch user details with JWT token
    const meResponse = await fetch(me, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${jwt}`,
      },
    });

    if (!meResponse.ok) {
      throw new Error("Failed to fetch user details");
    }

    const userDetails = await meResponse.json();

    return {
      ...responseData,
      userDetails,
    };
  } catch (error) {
    console.error("Login Service Error:", error);
    throw error;
  }
}

interface Role {
  id: number;
  name: string;
}

export async function sendArtistAccount(
  email: string,
  username: string,
  password: string
) {
  const url = new URL("/api/auth/local/register", strapiBaseUrl);
  const loginUrl = `${baseUrl}/login`;

  try {
    // Fetch the Artist role ID
    const rolesResponse = await fetch(
      `${strapiBaseUrl}/api/users-permissions/roles`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
        },
      }
    );

    const rolesData = await rolesResponse.json();
    const artistRoleId = rolesData.roles.find(
      (role: Role) => role.name === "Artist"
    )?.id;

    if (!artistRoleId) {
      throw new Error("Artist role not found");
    }

    // Register the user
    const registerResponse = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, email, password }),
    });

    const registerData = await registerResponse.json();

    if (!registerResponse.ok) {
      console.error("Registration Response:", registerData);
      throw new Error(registerData.error?.message || "Registration failed");
    }

    // Update the user's role
    const userId = registerData.user.id; // Ensure this matches Strapi's user response structure
    const updateResponse = await fetch(`${strapiBaseUrl}/api/users/${userId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
      },
      body: JSON.stringify({ role: artistRoleId }),
    });

    const updateData = await updateResponse.json();

    if (!updateResponse.ok) {
      console.error("Role Update Response:", updateData);
      throw new Error(
        updateData.error?.message || "Failed to assign Artist role"
      );
    }

    // Send welcome email
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Welcome to the Artist Platform",
      html: ArtistAccountTemplate({ email, password, loginUrl }),
    };

    try {
      await transporter.sendMail(mailOptions);
      return registerData;
    } catch (error) {
      console.error("Error sending artist account email:", error);
      throw error;
    }
  } catch (error) {
    console.error("Registration Service Error:", error);
    throw error;
  }
}
