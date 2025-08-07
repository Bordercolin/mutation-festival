"use client";
import React, { useEffect, useState } from "react";
import ProgramCard from "@/app/components/card/program";
import Filters from "@components/filter/filter";
import DateNavigation from "@components/navigation/dateNavigation";
import { getProgramData } from "@/queries/program";
import { Program } from "@/types/Program";
import { Location } from "@/types/Location";
import getLocationData from "@/queries/location";
import getCategoryData from "@/queries/categories";
import { Category } from "@/types/Category";
import { getAttendenceTypes } from "@/queries/attendance";
import { Attendance } from "@/types/Attendance";
import getDayData from "@/queries/day";
import styles from "./programPage.module.css";

const formatDateWithDay = (dateString: string): string => {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = {
    weekday: "long",
    month: "short",
    day: "numeric",
  };
  return date.toLocaleDateString(undefined, options); // E.g., "Thursday, Jan. 23"
};

export default function ProgramPage() {
  const [selectedDate, setSelectedDate] = useState("All");
  const [programs, setPrograms] = useState<Program[]>([]);
  const [filteredPrograms, setFilteredPrograms] = useState<Program[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [location, setLocation] = useState("");
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [category, setCategory] = useState("");
  const [accessOptions, setAccessOptions] = useState<Attendance[]>([]);
  const [accessOption, setAccessOption] = useState("");
  const [dates, setDates] = useState<string[]>([]);

  useEffect(() => {
    async function fetchData() {
      const programData = await getProgramData();
      setPrograms(programData);
      setFilteredPrograms(programData);

      const locationData = await getLocationData();
      setLocations(locationData.map((location) => location));

      const categoryData = await getCategoryData();
      setCategories(categoryData.map((category) => category));

      const accessOptionData = await getAttendenceTypes();
      setAccessOptions(
        accessOptionData.map((accessOption: Attendance) => accessOption)
      );

      const dayData = await getDayData();
      const formattedDays = dayData.map((day) => ({
        date: formatDateWithDay(day.date),
      }));
      setDates(formattedDays.map((day) => day.date)); // Store formatted dates
    }

    fetchData();
  }, []);

  useEffect(() => {
    let updatedPrograms = programs;

    if (search) {
      updatedPrograms = updatedPrograms.filter((program) =>
        program?.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category) {
      updatedPrograms = updatedPrograms.filter((program) =>
        program?.categories.some((cat) => cat.title === category)
      );
    }

    if (location) {
      updatedPrograms = updatedPrograms.filter(
        (program) => program?.location?.title === location
      );
    }

    if (accessOption) {
      updatedPrograms = updatedPrograms.filter(
        (program) => program?.attendance_type?.name === accessOption
      );
    }

    if (selectedDate !== "All") {
      updatedPrograms = updatedPrograms.filter(
        (program) => formatDateWithDay(program?.day?.date) === selectedDate
      );
    }

    setFilteredPrograms(updatedPrograms);
  }, [search, category, location, accessOption, selectedDate, programs]);

  return (
    <div>
      <main className="program-page">
        <h1>PROGRAM</h1>
        <Filters
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          categories={categories}
          location={location}
          setLocation={setLocation}
          locations={locations}
          accessOption={accessOption}
          setAccessOption={setAccessOption}
          accessOptions={accessOptions}
        />
        <DateNavigation
          dates={dates}
          onDateClick={(date) => setSelectedDate(date)}
          activeDate={selectedDate}
        />
        <div className="program-container">
          {filteredPrograms.map((program: Program) => (
            <ProgramCard key={program.documentId} {...program} />
          ))}
        </div>
      </main>
    </div>
  );
}
