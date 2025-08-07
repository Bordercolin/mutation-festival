"use client";

import React, { useRef, useState } from "react";
import styles from "../pageStyles/timetable.module.css";
import Image from "next/image";
import getLocationData from "@/queries/location";
import { getProgramData } from "@/queries/program";
import getDayData from "@/queries/day";

const fetchedLocations = await getLocationData();
const locations = fetchedLocations.map((location) => location.title);

const fetchedPrograms = await getProgramData();

const days = await getDayData();

const formatTime = (time: string): string => {
  const [hours, minutes] = time.split(":");
  const hour = parseInt(hours, 10);
  const isPM = hour >= 12;
  const formattedHour = hour % 12 || 12;
  return `${formattedHour}:${minutes} ${isPM ? "PM" : "AM"}`;
};

const formatDate = (dateString: string) => {
  const options: Intl.DateTimeFormatOptions = { year: "numeric", month: "long", day: "numeric" };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

export default function Timetable() {
  const timetableRef = useRef<HTMLDivElement>(null);

  const [selectedDate, setSelectedDate] = useState(days[0]?.date || "");

  const scrollLeft = () => {
    if (timetableRef.current) {
      timetableRef.current.scrollBy({
        left: -300,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (timetableRef.current) {
      timetableRef.current.scrollBy({
        left: 300,
        behavior: "smooth",
      });
    }
  };

  const calculateGridPlacement = (event: {
    start_time: string;
    end_time: string;
    location: string;
  }) => {
    const rowStart = times.indexOf(event.start_time) + 1;
    const rowSpan =
      times.indexOf(event.end_time) - times.indexOf(event.start_time);
    const colStart = locations.indexOf(event.location) + 1;

    return { rowStart, rowSpan, colStart };
  };

  // Filter and format events for the selected date
  const events = fetchedPrograms
    .filter((program) => program?.day?.date === selectedDate)
    .map((program, index) => ({
      id: index + 1,
      title: program.title,
      location: program.location.title,
      start_time: formatTime(program.start_time),
      end_time: formatTime(program.end_time),
    }));

  const times = [
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
    "12:30 PM",
    "1:00 PM",
    "1:30 PM",
    "2:00 PM",
    "2:30 PM",
    "3:00 PM",
    "3:30 PM",
    "4:00 PM",
    "4:30 PM",
    "5:00 PM",
    "5:30 PM",
    "6:00 PM",
    "6:30 PM",
    "7:00 PM",
    "7:30 PM",
    "8:00 PM",
    "8:30 PM",
    "9:00 PM",
    "9:30 PM",
    "10:00 PM",
    "10:30 PM",
    "11:00 PM",
    "11:30 PM",
    "12:00 AM",
  ];

  return (
    <section>
      <h1>Timetable</h1>

      <div className={styles.dateButtons}>
        {days.map((day) => (
          <button
            key={day.date}
            className={`${styles.dateButton} ${
              selectedDate === day.date ? styles.active : ""
            }`}
            onClick={() => setSelectedDate(day.date)}
          >
            {formatDate(day.date)}
          </button>
        ))}
      </div>

      <div className={styles.container}>
        <div className={styles.directionButtonsContainer}>
          <button className={styles.directionButton} onClick={scrollLeft}>
            <Image
              src={"/leftArrow.svg"}
              alt="Left Arrow"
              width={40}
              height={40}
            />
          </button>

          <button className={styles.directionButton} onClick={scrollRight}>
            <Image
              src={"/rightArrow.svg"}
              alt="Left Arrow"
              width={40}
              height={40}
            />
          </button>
        </div>
        <div
          className="overflow-hidden relative"
          style={{ maxWidth: "100%" }}
          ref={timetableRef}
        >
          <div
            className="grid timetable-grid"
            style={{
              gridTemplateColumns: `repeat(${
                locations.length + 1
              }, minmax(100px, 1fr))`,
              gridTemplateRows: `repeat(${times.length + 1}, 50px)`,
              minWidth: `${locations.length * 150}px`,
              position: "relative",
            }}
          >
            <div></div>
            {times.map((time, index) => (
              <div
                key={index}
                className={styles.timeHeader}
                style={{ gridRow: `${index + 2}` }}
              >
                {time}
              </div>
            ))}

            {/* Location Headers */}
            {locations.map((location, index) => (
              <div
                key={index}
                className={styles.locationHeader}
                style={{ gridColumn: `${index + 2}` }}
              >
                {location}
              </div>
            ))}

            {/* Events */}
            {events.map((event) => {
              const { rowStart, rowSpan, colStart } =
                calculateGridPlacement(event);
              return (
                <div
                  key={event.id}
                  className={styles.event}
                  style={{
                    gridRow: `${rowStart + 1} / span ${rowSpan}`,
                    gridColumn: `${colStart + 1}`,
                  }}
                >
                  {event.title}
                </div>
              );
            })}
            <div className={styles.block}></div>
          </div>
        </div>
        <style jsx>{`
          .timetable-grid {
            display: grid;
          }

          /* Mobile styles */
          @media (max-width: 768px) {
            .timetable-grid {
              gridtemplatecolumns: repeat(${locations.length + 1}, 150px);
              gridtemplaterows: auto; /* Let rows adjust based on content */
            }
          }

          @media (max-width: 480px) {
            .timetable-grid {
              gridtemplatecolumns: repeat(${locations.length + 1}, 120px);
              gridtemplaterows: auto; /* Further compact rows */
            }
          }
        `}</style>
      </div>
    </section>
  );
}
