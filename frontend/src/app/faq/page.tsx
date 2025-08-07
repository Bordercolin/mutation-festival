"use client";
import getFaqData from "@/queries/faq";
import { FaqItem } from "@/types/types";
import { useState, useEffect } from "react";
import QandA from "../components/faq/q&a";
import styles from "@components/faq/faq.module.css";

export default function FaqPage() {
  const [faqData, setFaqData] = useState<FaqItem[] | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getFaqData();
        setFaqData(data);
      } catch (error) {
        console.log("Error fetching FAQ data:", error);
      }
    }

    fetchData();
  }, []);

  return (
    <section className={styles.faqContainer}>
      <h1>FAQ</h1>
      <ul>
        {faqData?.map((item) => (
          <QandA key={item.documentId} item={item} />
        ))}
      </ul>
    </section>
  );
}
