import React from "react";
import styles from "./homeProgramCard.module.css";
import Image from "next/image";
import Link from "next/link";

type Props = {
  title: string;
  start: string;
  end: string;
  imagePath?: string;
  signUp?: string;
  day?: string;
  location?: string;
  category?: string;
};

export default function HomeProgramCard({
  title,
  start,
  end,
  imagePath,
  signUp,
  location,
  category,
}: Props) {
  return (
    <div className={styles.cardContainer}>
      <div className={styles.imageContainer}>
        <Image src={`${imagePath}`} alt="news" fill={true} />

        <div className={styles.location}>
          <p>{location}</p>
        </div>

        <div className={styles.category}>
          <p>{category}</p>
        </div>
      </div>
      <div className={styles.textContainer}>
        <div className={styles.titleContainer}>
          <h3 className={styles.programTitle}>{title}</h3>
          {signUp && (
            <Link className={styles.signUp} href={signUp}>
              {" "}
              Sign up{" "}
            </Link>
          )}
        </div>
        <div className={styles.timeContainer}>
          <p className={styles.time}>
            {start} - {end}
          </p>
        </div>
      </div>
    </div>
  );
}
