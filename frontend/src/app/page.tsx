"use client";
import React, { useEffect, useState } from "react";
import Hero from "@/app/components/hero/hero";
import getHomeData from "@/queries/home";
import { getProgramData } from "@/queries/program";
import getNewsData from "@/queries/news"; // Import the news data query
import { HomePage } from "@/types/types";
import { Program } from "@/types/Program";
import { NewsData } from "@/types/News";
import HomeProgramCard from "./components/card/HomeProgramCard";
import HomeNewsCard from "./components/card/HomeNewsCard";
import styles from "./pageStyles/home.module.css";

export default function Home() {
  const [homeData, setHomeData] = useState<HomePage | null>(null);
  const [programs, setPrograms] = useState<Program[] | null>(null);
  const [news, setNews] = useState<NewsData[] | null>(null); // State for news data

  useEffect(() => {
    async function fetchData() {
      try {
        const homeResponse = await getHomeData();
        setHomeData(homeResponse.homePage);

        const programResponse = await getProgramData();
        setPrograms(programResponse);

        const newsResponse = await getNewsData(); // Fetch news data
        setNews(newsResponse);

      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }

    fetchData();
  }, []);

  // Extract hero data
  const heroData = homeData?.hero || [];
  const backgroundImage =
    heroData.find((item) => item.image)?.image?.url ||
    "/assets/images/background.jpg";

  const title =
    heroData.find((item) => item.componentName === "festName")?.heading ||
    "Default Title";
  const subtitle =
    heroData.find((item) => item.componentName === "festYear")?.title ||
    "Default Subtitle";
  const date =
    heroData.find((item) => item.componentName === "festDate")?.description ||
    "Default Date";
  const location =
    heroData.find((item) => item.componentName === "location")?.text ||
    "Default Location";

  // Extract "About Us" section data
  const aboutUs = homeData?.About_us?.[0];

  return (
    <div>
      <Hero
        backgroundImage={backgroundImage}
        title={title}
        subtitle={subtitle}
        date={date}
        location={location}
        accessInfo="Free Access / Free Registration"
      />

      {/* About Section */}
      {aboutUs ? (
        <section className="w-full bg-black text-white px-6 md:px-12 lg:px-24 py-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 uppercase">
              {aboutUs.title}
            </h2>
            <p className="text-lg leading-relaxed">{aboutUs.content}</p>
          </div>
        </section>
      ) : (
        <section className="w-full bg-black text-white px-6 md:px-12 lg:px-24 py-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 uppercase">
              About Us
            </h2>
            <p className="text-lg leading-relaxed">
              Content for the About Us section is not available.
            </p>
          </div>
        </section>
      )}

      {/* Programs Section */}
      <section>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 uppercase">
          Programs
        </h2>
        <div className={styles.programsSection}>
          {programs ? (
            programs.map((program) => (
              <HomeProgramCard
                key={program.documentId}
                title={program.title}
                start={program.start_time}
                end={program.end_time}
                imagePath={program.images?.[0]?.url || "news-mock-image.png"}
                category={program?.categories[0]?.title || "Category"}
                location={program?.location?.title}
                signUp="/"
              />
            ))
          ) : (
            <p>Loading programs...</p>
          )}
        </div>
      </section>

      {/* News Section */}
      <section>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 uppercase">News</h2>
        <div className={styles.programsSection}>
          {news ? (
            news.map((newsItem) => (
              <HomeNewsCard
                key={newsItem.image.documentId}
                title={newsItem.title}
                imagePath={newsItem.image.url || "news-mock-image.png"}
              />
            ))
          ) : (
            <p>Loading news...</p>
          )}
        </div>
      </section>
    </div>
  );
}
