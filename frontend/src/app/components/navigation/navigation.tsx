import styles from "./navigation.module.css";

import StyledButton from "@/app/components/button/StyledButton";
import Image from "next/image";
import Link from "next/link";

import { getUserMeLoader } from "@/app/data/services/get-user-me-loader";
import getNavigationData from "@/queries/navigation";
import MobileNavigation from "./mobileNavigation";

export default async function Navigation({ linksPosition = "middle" }) {
  // Fetch user data
  const user = await getUserMeLoader();
  // Fetch navigation data from the database
  const navigationData = await getNavigationData();

  // Extract relevant data
  const navigation = navigationData?.navigationBar?.navigation;
  const logo = navigation?.logo; // Directly access the logo object
  const links = navigation?.navigation_link || [];

  // Handle dynamic positioning of links
  const linksClass =
    linksPosition === "right"
      ? `${styles.linksContainer} ${styles.rightOfButton}`
      : linksPosition === "left"
      ? `${styles.linksContainer} ${styles.rightOfLogo}`
      : `${styles.linksContainer} ${styles.middle}`;

  return (
    <div className={styles.navContainer}>
      {/* Home Icon */}
      <Link href="/">
        <Image
          className={styles.home}
          src="/assets/images/icons/home.svg"
          alt="Home Icon"
          width={30}
          height={30}
        />
      </Link>
      
      {/* Logo */}
      {logo?.image?.url && (
        <Link href="/">
          <Image
            className={styles.logo}
            src={logo.image.url} // Access the nested image URL
            alt={logo.image.name || "Logo"} // Use the nested image name for alt text
            width={200}
            height={200}
          />
        </Link>
      )}

      {/* Mobile Navigation */}
      <MobileNavigation user={user} />

      {/* Navigation Links */}
      <div className={`${linksClass} ${styles.allLinks}`}>
        {links.map((link) => (
          <Link key={link.id} href={link.path}>
            {link.title}
          </Link>
        ))}
      </div>

      {/* User Buttons */}
      {user.ok ? (
        <Link href="/profile">
          <StyledButton>My account</StyledButton>
        </Link>
      ) : (
        <div className={styles.linksContainer}>
          <Link href="/login">Login</Link>
          <Link href="/register">Sign Up</Link>
        </div>
      )}
    </div>
  );
}
