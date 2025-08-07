"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import "./footer.css";
import getFooterData from "@/queries/footer";
import { FooterData } from "@/types/types";

export default function Footer() {
  const [footerData, setFooterData] = useState<FooterData | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getFooterData();
        setFooterData(data);
      } catch (error) {
        console.error("Error fetching footer data:", error);
      }
    }

    fetchData();
  }, []);

  if (!footerData) {
    return null; // Display nothing if data is not available yet
  }

  const { logo, navigation, contact, policies, sponsors } = footerData;

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo Section */}
        {logo && (
          <div className="footer-logo-section">
            <img
              src={logo.url} // Use the fully qualified URL from the query
              alt={logo.name || "Logo"}
              className="footer-logo"
            />
          </div>
        )}

        {/* Navigation Section */}
        <div className="footer-section footer-navigation">
          <h4 className="footer-heading">Navigation</h4>
          <ul className="footer-links">
            {navigation.map(
              (link) =>
                link.show && ( // Render only if `show` is true
                  <li key={link.id} className="footer-link-item">
                    <Link href={link.path}>{link.title}</Link>
                  </li>
                )
            )}
          </ul>
        </div>

        {/* Contact Section */}
        <div className="footer-section footer-contact">
          <h4 className="footer-heading">Contact</h4>
          <ul className="social-links">
            {contact.map((item, index) => {
              return item.image ? (
                <li
                  key={item.image.documentId || index}
                  className="social-link-item"
                >
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    <img
                      src={item.image.url} // Use the image URL
                      alt={item.image.name || "Social Media Icon"} // Use the image name as the alt text
                      className="social-media-icon"
                    />
                  </a>
                </li>
              ) : null;
            })}
          </ul>
        </div>

        {/* Policies Section */}
        <div className="footer-section footer-policies">
          <h4 className="footer-heading">Policies</h4>
          <ul className="footer-links">
            {policies.map((policy) =>
              policy.show ? ( // Render only if `show` is true
                <li key={policy.id} className="footer-link-item">
                  <Link href={policy.path}>{policy.title}</Link>
                </li>
              ) : null
            )}
          </ul>
        </div>
      </div>

      {/* Sponsors Section */}
      {sponsors.length > 0 && (
        <div className="footer-sponsors">
          <h4 className="footer-heading">Sponsors</h4>
          <div className="sponsor-logos">
            {sponsors.map((sponsor, index) => (
              <img
                key={index}
                src={sponsor.url} // Use the fully qualified URL from the query
                alt={sponsor.name || `Sponsor ${index + 1}`}
                className="sponsor-logo"
              />
            ))}
          </div>
        </div>
      )}
    </footer>
  );
}
