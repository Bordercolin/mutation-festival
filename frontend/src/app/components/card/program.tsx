import React from "react";
import Image from "next/image";
import "./program.css";
import Link from "next/link";
import { Program } from "@/types/Program";

const formatSimpleTime = (time: string) => {
  if (!time) return "";
  const [hours, minutes] = time.split(":");
  return `${hours}:${minutes}`;
};

export default function ProgramCard({
  images,
  documentId,
  title,
  location,
  start_time,
  end_time,
}: Program) {
  return (
    <Link href={`/program/${documentId}`} className="program-card">
      <div className="program-image-container">
        <Image
          src={images?.[0]?.url || "/placeholder-image.jpg"}
          alt={title}
          width={300}
          height={200}
          className="program-image"
        />
        <span className="program-type">{location?.title}</span>
      </div>
      <div className="program-info">
        <div className="program-title-container">
          <h3 className="program-title">{title}</h3>
          <span className="program-time">
            {formatSimpleTime(start_time)} - {formatSimpleTime(end_time)}
          </span>
        </div>
        <button className="signup-button">Sign Up</button>
      </div>
    </Link>
  );
}
