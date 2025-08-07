import React from "react";
import styles from "./cardLink.module.css";
import Link from "next/link";

type Props = {
  children: React.ReactNode;
  link: string;
};

export default function CardLink({ children, link }: Props) {
  return (
    <div className={styles.linkContainer}>
      <Link href={link}>
        <p className={styles.link}>{children}</p>
      </Link>
    </div>
  );
}
