"use client";

import { useActionState } from "react";
import { changeUsernameAction } from "@/app/data/actions/user-actions";
import { SubmitButton } from "@/app/components/custom/submit-button";
import Input from "@/app/components/global/input/input";
import styles from "./form.module.css";
import { ZodErrors } from "@/app/components/custom/zod-errors";
import { StrapiErrorsT } from "@/types/StrapiErrors";
import StrapiErrors from "@/app/components/custom/strapi-errors";

const INITIAL_STATE: {
  zodErrors: { username?: string[] };
  strapiErrors: StrapiErrorsT | null;
  data: { username?: string } | null;
  message: string;
  loading: boolean;
  error: string;
} = {
  zodErrors: { username: [] },
  strapiErrors: null,
  data: null,
  message: "",
  loading: false,
  error: "",
};

interface User {
  username: string;
}

export default function ChangeUsernameForm({ user }: { user: User }) {
  const [formState, formAction] = useActionState(
    changeUsernameAction,
    INITIAL_STATE
  );

  return (
    <div className={styles.formGroup}>
      <form action={formAction}>
        <h2>Change username</h2>
        <div>
          <Input
            label="Username"
            id="username"
            inputName="username"
            type="text"
            placeholder={user.username}
            htmlFor="username"
            
          />
          <div className={styles.errorMessage}>
            <ZodErrors
              error={
            formState?.zodErrors?.username
              ? formState.zodErrors.username
              : []
              }
            />
          </div>
        </div>
        <div className={styles.errorMessage}>
          <StrapiErrors error={formState?.strapiErrors} />
        </div>
        <SubmitButton text="Change Username" loadingText="Changing..." />
      </form>
    </div>
  );
}
