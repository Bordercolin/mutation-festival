import { LogoutButton } from "@/app/components/custom/logout-button";
import styles from "./profile.module.css";
import ChangeUsernameForm from "../components/forms/change-username-form";
import { getUserMeLoader } from "../data/services/get-user-me-loader";
import { ChangePasswordForm } from "../components/forms/change-password-form";
import Link from "next/link";
import StyledButton from "../components/button/StyledButton";

export default async function ProfileRoute() {
  const user = await getUserMeLoader();
  return (
    <div className={styles.profileContainer}>
      <h1>Profile</h1>
      <div className={styles.profileActions}>
        <h2>Create a program</h2>
        {user.data.role && user.data.role.name === "Artist" && (
          <Link href="/program/create">
            <StyledButton>Create Program</StyledButton>
          </Link>
        )}
      </div>
      <ChangeUsernameForm user={user.data} />
      <ChangePasswordForm user={user.data} />
      <LogoutButton />
    </div>
  );
}
