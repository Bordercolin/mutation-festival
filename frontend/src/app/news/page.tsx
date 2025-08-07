"use client";

import React, { useEffect, useState } from "react";
import styles from "./news.module.css";
import Image from "next/image";
import CardLink from "../components/button/CardLink";
import getNewsData from "@/queries/news"; // Import the news query function
import { NewsData } from "@/types/News"; // Import the NewsData type

export default function NewsPage() {
  const [news, setNews] = useState<NewsData[] | null>(null); // State for news items

  useEffect(() => {
    async function fetchNews() {
      try {
        const newsResponse = await getNewsData(); // Fetch news data from the database
        setNews(newsResponse);
      } catch (error) {
        console.error("Error fetching news data:", error);
      }
    }

    fetchNews();
  }, []);

  if (!news) {
    return <p>Loading news...</p>;
  }

  return (
    <div className={styles.news_page}>
      <h1>NEWS</h1>

      {/* Render cards for each news item */}
      {news.map((newsItem) => (
        <div key={newsItem.image.documentId} className={styles.cardContainer}>
          {/* Image Section */}
          <div className={styles.imageContainer}>
            <Image
              src={newsItem.image.url} // Use the image URL from the database
              alt={newsItem.title}
              layout="fill"
              objectFit="cover"
            />
          </div>

          {/* Text Section */}
          <div className={styles.textContainer}>
            <div className={styles.text}>
              <h2>{newsItem.title}</h2>
              <p>{newsItem.description}</p>
            </div>

            {/* Link Section */}
            <CardLink link={`/news/${newsItem.documentId}`}>Read more</CardLink>
          </div>
        </div>
      ))}
    </div>
  );
}
