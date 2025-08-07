"use client";
import { getNewsById } from "@/queries/news";
import { NewsData } from "@/types/News";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./news-details.module.css";

export default function NewsDetailPage() {
  const { newsId } = useParams();
  const [news, setNews] = useState<NewsData | null>(null);
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1337";

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getNewsById(String(newsId));
        setNews(data);
      } catch (error) {
        console.error("Error fetching news data:", error);
      }
    }

    fetchData();
  }, [newsId]);

  return (
    <div className={styles.newsDetailPage}>
      <h1>{news?.title}</h1>
      {news?.image && (
        <img src={`${news.image?.url}`} alt={news?.title} />
      )}
      <p>{news?.description}</p>
    </div>
  );
}
