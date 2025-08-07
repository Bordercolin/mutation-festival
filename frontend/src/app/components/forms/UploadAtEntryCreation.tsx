"use client";
import { uploadAtEntryCreationAction } from "@/app/actions";
import { useActionState, useEffect, useRef, useState } from "react";
import { SubmitButton } from "@components/custom/submit-button";
import FormInput from "./formInputs";
import styles from "./form.module.css";
import getCategoryData from "@/queries/categories";
import { Category } from "@/types/Category";
import { Location } from "@/types/Location";
import { Attendance } from "@/types/Attendance";
import getLocationData from "@/queries/location";
import { getAttendenceTypes } from "@/queries/attendance";
import { Day } from "@/types/types";
import getDayData from "@/queries/day";

const initialState = {
  uploadError: null,
  uploadSuccess: "",
};

export default function UploadAtEntryCreation() {
  const [state, formAction] = useActionState(
    uploadAtEntryCreationAction,
    initialState
  );
  const formRef = useRef<HTMLFormElement>(null);
  const [startTime, setStartTime] = useState("00:00:00.000"); // Default to avoid mismatch
  const [endTime, setEndTime] = useState("00:00:00.000"); // Default to avoid mismatch
  const [success, setSuccess] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [attendances, setAttendances] = useState<Attendance[]>([]);
  const [days, setDays] = useState<Day[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const categoryData = await getCategoryData();
      setCategories(categoryData.map((category) => category));

      const locationData = await getLocationData();
      setLocations(locationData.map((location) => location));

      const attendanceData = await getAttendenceTypes();
      setAttendances(attendanceData.map((attendance) => attendance));

      const dayData = await getDayData();
      setDays(dayData);
    };
    fetchData();
  }, []);
  useEffect(() => {
    if (state?.uploadSuccess) {
      setSuccess("Program added successfully");
      formRef?.current?.reset(); // Only reset after success
    }
  }, [state]);

  const handleTimeChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
    setTime: React.Dispatch<React.SetStateAction<string>>
  ) => {
    const timeValue = e.target.value; // e.g., "14:30"
    const formattedValue = `${timeValue}:00.000`; // Append seconds and milliseconds
    setTime(formattedValue);
  };

  return (
    <form
      ref={formRef}
      action={formAction}
      method="post"
      className={styles.formContainer}
    >
      <div>
        <h1>Create a program</h1>
        <div>
          <span className={styles.span}>
            Here, you can create a program with a featured image
          </span>
        </div>

        <div>
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="hs-floating-input-email">
              Program name
            </label>
            <FormInput
              type="text"
              name="title"
              id="hs-floating-input-email"
              placeholder="Program Name"
            />
          </div>

          <div className={styles.formGroup}>
            <label
              className={styles.label}
              htmlFor="hs-floating-input-description"
            >
              Description
            </label>
            <FormInput
              type="text"
              name="description"
              id="hs-floating-input-description"
              placeholder="Description"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="category">
              Category
            </label>
            <select className={styles.select} name="category" id="category" defaultValue="">
              <option
                className={styles.selectPlaceholder}
                value=""
                disabled
              >
                Select Category
              </option>
              {categories.map((category) => (
                <option key={category.documentId} value={category.documentId}>
                  {category.title}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.formGroup}>
            <label
              className={styles.label}
              htmlFor="hs-floating-input-description"
            >
              Location
            </label>
            <select className={styles.select} name="location" id="location" defaultValue="">
              <option
                className={styles.selectPlaceholder}
                value=""
                disabled
              >
                Select Location
              </option>
              {locations.map((location) => (
                <option key={location.documentId} value={location.documentId}>
                  {location.title}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.formGroup}>
            <label
              className={styles.label}
              htmlFor="hs-floating-input-description"
            >
              Attendance Type
            </label>
            <select
              className={styles.select}
              name="attendance_type"
              id="attendance_type"
              defaultValue=""
            >
              <option
                className={styles.selectPlaceholder}
                value=""
                disabled
              >
                Select Attendance Type
              </option>
              {attendances.map((attendance) => (
                <option
                  key={attendance.documentId}
                  value={attendance.documentId}
                >
                  {attendance.name}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.formGroup}>
            <label
              className={styles.label}
              htmlFor="hs-floating-input-start_time"
            >
              Start Time
            </label>
            <FormInput
              type="time"
              name="start_time"
              id="hs-floating-input-start_time"
              value={startTime.slice(0, 5)} // Show only "HH:mm" in the input
              onChange={(e) => handleTimeChange(e, setStartTime)}
              placeholder="00:00"
            />
          </div>
          <div className={styles.formGroup}>
            <label
              className={styles.label}
              htmlFor="hs-floating-input-end_time"
            >
              End Time
            </label>
            <FormInput
              type="time"
              name="end_time"
              id="hs-floating-input-end_time"
              value={endTime.slice(0, 5)} // Show only "HH:mm" in the input
              onChange={(e) => handleTimeChange(e, setEndTime)}
              placeholder="00:00"
            />
          </div>
          {/* Hidden Inputs to Submit Correctly Formatted Values */}
          <input type="hidden" name="start_time" value={startTime} />
          <input type="hidden" name="end_time" value={endTime} />

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="hs-floating-input-day">
              Day
            </label>
            <select
              className={styles.select}
              name="day"
              id="day"
              defaultValue=""
            >
              <option className={styles.selectPlaceholder} value="" disabled>
                Select Day
              </option>
              {days.map((day) => (
                <option key={day.documentId} value={day.documentId}>
                  {day.date}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Upload featured image</label>
            <span>
              This image will be showcased as the main image for the program
            </span>
            <FormInput type="file" name="files" />
            <span className={styles.span}>
              PNG, JPG SVG, WEBP, and GIF are Allowed.
            </span>
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Upload images</label>
            <span>
              These images will be showcased on the detail page of the program
            </span>
            <FormInput type="file" multiple name="files" />
            <span className={styles.span}>
              PNG, JPG SVG, WEBP, and GIF are Allowed.
            </span>
          </div>
        </div>

        <div className={styles.formGroup}>
          {state?.uploadError ? <span>{state.uploadError}</span> : null}
          {success ? <span>{success}</span> : null}
          <SubmitButton text="Upload" loadingText="Uploading..." />
        </div>
      </div>
    </form>
  );
}
