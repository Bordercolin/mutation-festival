"use client";
import { getProgramById } from "@/queries/program";
import { Program } from "@/types/Program";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./program-details.module.css";

export default function ProgramDetailPage() {
  const { programId } = useParams();
  const [program, setProgram] = useState<Program | null>(null);
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1337";
  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getProgramById(String(programId));
        setProgram(data);
      } catch (error) {
        console.error("Error fetching program data:", error);
      }
    }

    fetchData();
  }, [programId]);

  return (
    <div className={styles.programDetailPage}>
      <h1>{program?.title}</h1>
      <p className={styles.metaData}>Locatie: {program?.location?.title}</p>

      <p className={styles.metaData}>
        {program?.start_time} - {program?.end_time}
      </p>
      <p className={styles.metaData}>
        Categorie: {program?.categories[0].title}
      </p>
      <div className={styles.content}>
        <Image
          className={styles.image}
          src={program?.featured_image?.url || ""}
          alt={program?.title || "Program image"}
          width={500}
          height={300}
        />

        <p>{program?.description}</p>
      </div>
    </div>
  );
}
