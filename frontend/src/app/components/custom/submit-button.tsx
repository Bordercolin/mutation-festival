"use client";
import { useFormStatus } from "react-dom";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import styles from "./submit-button.module.css";

function Loader({ text }: { readonly text: string }) {
  return (
    <div className={styles.loaderContainer}>
      <Loader2 className={styles.loaderIcon} />
      <p>{text}</p>
    </div>
  );
}

interface SubmitButtonProps {
  text: string;
  loadingText: string;
  className?: string;
  loading?: boolean | undefined;
  component?: React.ReactNode;
}

export function SubmitButton({
  text,
  loadingText,
  loading,
  className,
  component,
}: Readonly<SubmitButtonProps>) {
  const status = useFormStatus();
  return (
    <button
      type="submit"
      aria-disabled={status.pending || loading}
      disabled={status.pending || loading}
      className={cn(styles.submitButton, className)}
    >
      {status.pending || loading ? <Loader text={loadingText} /> : <div className={styles.submitButtonText}>{component}{text}</div>}
    </button>
  );
}
