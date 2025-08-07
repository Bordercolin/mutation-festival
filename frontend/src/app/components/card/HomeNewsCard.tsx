import React from "react";
import styles from "./homeProgramCard.module.css";
import Image from "next/image";

type Props = {
  title: string;
  imagePath?: string; // The full URL of the image
};

export default function HomeNewsCard({ title, imagePath }: Props) {
  return (
    <div className={styles.cardContainer}>
      <div className={styles.imageContainer}>
        {imagePath ? (
          <Image
            src={imagePath} // Use the full imagePath directly
            alt={title} // Use title for alt text
            fill={true}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className={styles.placeholderImage}>No Image Available</div> // Fallback for missing image
        )}
      </div>
      <div className={styles.textContainer}>
        <h3 className={styles.programTitle}>{title}</h3>
      </div>
    </div>
  );
}
