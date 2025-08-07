"use client";
import React from "react";
import "./dateNavigation.css";

type DateNavigationProps = {
  dates: string[]; // Array of dates to render
  onDateClick?: (date: string) => void; // Optional handler for date clicks
  activeDate?: string; // Currently active date
};

const DateNavigation: React.FC<DateNavigationProps> = ({
  dates,
  onDateClick,
  activeDate,
}) => {
  return (
    <div className="date-navigation">
      <a
        href="#"
        className={activeDate === "All" ? "active" : ""}
        onClick={() => onDateClick?.("All")}
      >
        All
      </a>
      {dates.map((date, index) => (
        <a
          key={index}
          href="#"
          className={activeDate === date ? "active" : ""}
          onClick={() => onDateClick?.(date)}
        >
          {date}
        </a>
      ))}
    </div>
  );
};

export default DateNavigation;
