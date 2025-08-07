"use client";

import { useEffect, useState } from "react";
import styles from "./navigation.module.css";
import Image from "next/image";
import Link from "next/link";
import StyledButton from "@/app/components/button/StyledButton";
import getNavigationData from "@/queries/navigation";

export default function MobileNavigation({ user }: { user: { ok: boolean } }) {
  const [isMobileNavVisible, setIsMobileNavVisible] = useState(false);
  const [links, setLinks] = useState<
    { id: string; title: string; path: string }[]
  >([]);

  const toggleMobileNav = () => {
    setIsMobileNavVisible((prev) => !prev);
  };

  useEffect(() => {
    if (isMobileNavVisible) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    // Cleanup overflow style when component unmounts or visibility changes
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMobileNavVisible]);

  // Fetch navigation links
  useEffect(() => {
    async function fetchNavigationLinks() {
      try {
        const navigationData = await getNavigationData();
        const navigationLinks =
          navigationData?.navigationBar?.navigation?.navigation_link || [];
        setLinks(navigationLinks);
      } catch (error) {
        console.error("Error fetching navigation links:", error);
      }
    }

    fetchNavigationLinks();
  }, []);

  return (
    <>
      <div className={styles.hamburger} onClick={toggleMobileNav}>
        <Image
          src={"/assets/images/icons/hamburger.svg"}
          alt="Hamburger"
          width={40}
          height={40}
        />
      </div>

      <div
        className={`${styles.mobile_nav_container} ${
          isMobileNavVisible ? styles.mobile_nav_visible : ""
        }`}
      >
        <div className={styles.mobile_links_container}>
          {/* Render navigation links dynamically */}
          {links.map((link) => (
            <Link key={link.id} href={link.path}>
              {link.title}
            </Link>
          ))}

          {/* Authentication Links */}
          <div>
            {user.ok ? (
              <Link href="/" className={styles.authLinksContainer}>
                <StyledButton>My account</StyledButton>
              </Link>
            ) : (
              <div className={styles.authLinksContainer}>
                <div className={styles.linksContainer}>
                  <Link href="/login">Login</Link>
                  <Link href="/register">Sign Up</Link>
                </div>
              </div>
            )}
            <div className={styles.close} onClick={toggleMobileNav}>
              <Image
                src={"/assets/images/icons/close.svg"}
                alt="Close"
                width={30}
                height={30}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
