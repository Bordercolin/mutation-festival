"use client";
import React from "react";
import FormInput from "@components/forms/formInputs";
import "./filter.css";
import { Location } from "@/types/Location";
import { Category } from "@/types/Category";
import { Attendance } from "@/types/Attendance";

type FiltersProps = {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  category: string;
  setCategory: React.Dispatch<React.SetStateAction<string>>;
  categories: Category[];
  location: string;
  setLocation: React.Dispatch<React.SetStateAction<string>>;
  locations: Location[];
  accessOption: string;
  setAccessOption: React.Dispatch<React.SetStateAction<string>>;
  accessOptions: Attendance[];
};

const Filters: React.FC<FiltersProps> = ({
  search,
  setSearch,
  category,
  setCategory,
  categories,
  location,
  setLocation,
  locations,
  accessOption,
  setAccessOption,
  accessOptions,
}) => {
  return (
    <div className="filters">
      <FormInput
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <FormInput
        type="select"
        placeholder="Select category"
        options={categories.map((category) => category.title)}
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <FormInput
        type="select"
        placeholder="Location"
        options={locations.map((location) => location.title)}
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />
      <FormInput
        type="select"
        placeholder="Access options"
        options={accessOptions.map((accessOption) => accessOption.name)}
        value={accessOption}
        onChange={(e) => setAccessOption(e.target.value)}
      />
    </div>
  );
};

export default Filters;
