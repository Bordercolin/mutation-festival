import { logoutAction } from "@/app/data/actions/auth-actions";
import { LogOut } from "lucide-react";
import { SubmitButton } from "./submit-button";
import styles from "./logout.module.css";

export function LogoutButton() {
  return (
    <form action={logoutAction} className={styles.formContainer}>
      <SubmitButton
        text="Logout"
        loadingText="Logging out..."
        component={<LogOut className="w-6 h-6 hover:text-primary" />}
      />
    </form>
  );
}
