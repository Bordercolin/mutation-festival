"use client";

import { useState, startTransition } from "react";
import { useActionState } from "react";
import styles from "./form.module.css";
import { ZodErrors } from "@/app/components/custom/zod-errors";
import Input from "../global/input/input";
import { SubmitButton } from "../custom/submit-button";
import { StrapiErrorsT } from "@/types/StrapiErrors";
import StrapiErrors from "../custom/strapi-errors";
import { artistAccountAction } from "@/app/data/actions/auth-actions";

const INITIAL_STATE: {
  zodErrors: { email?: string[]; username?: string[] } | null;
  strapiErrors: StrapiErrorsT | null;
  data: { email?: string; username?: string } | null;
  message: string;
  loading: boolean;
  error: string;
} = {
  zodErrors: null,
  strapiErrors: null,
  data: null,
  message: "",
  loading: false,
  error: "",
};

export function ArtistRegisterForm() {
  const [formState, formAction] = useActionState(
    artistAccountAction,
    INITIAL_STATE
  );
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    startTransition(() => {
      formAction(formData);
    });
  };

  return (
    <div className={styles.formContainer}>
      <h1 className="header-style text-center">Request Artist Login</h1>
      <form onSubmit={handleSubmit}>
        {formState.message &&
          !formState.zodErrors &&
          !formState.strapiErrors && (
            <div className={styles.successMessage}>{formState.message}</div>
          )}
        {"error" in formState && formState.error && (
          <div className={styles.errorMessage}>{formState.error}</div>
        )}
        {formState.strapiErrors && (
          <StrapiErrors error={formState.strapiErrors} />
        )}
        <div className={styles.inputWrapper}>
          <Input
            label="Email"
            id="email"
            inputName="email"
            type="text"
            placeholder="email"
            htmlFor="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <div className={styles.errorMessage}>
            <ZodErrors
              error={
                formState?.zodErrors?.email ? formState.zodErrors.email : []
              }
            />
          </div>
        </div>
        <div className={styles.inputWrapper}>
          <Input
            label="Username"
            id="username"
            inputName="username"
            type="text"
            placeholder="username"
            htmlFor="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <div className={styles.errorMessage}>
            <ZodErrors
              error={
                formState?.zodErrors?.email ? formState.zodErrors.email : []
              }
            />
          </div>
        </div>

        <SubmitButton
          className=""
          text="Send Artist Login"
          loading={"loading" in formState && !!formState.loading}
          loadingText="Sending..."
        />
      </form>
    </div>
  );
}
