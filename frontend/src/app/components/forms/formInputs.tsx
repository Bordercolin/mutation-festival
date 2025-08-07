"use client";
import React from "react";
import "./formInput.css";

type FormInputProps = {
  type?:
    | "text"
    | "select"
    | "file"
    | "time"
    | "email"
    | "password"
    | "number"
    | "date"
    | "checkbox"
    | "radio"
    | "textarea"; // Added more input types
  name?: string; // Input name
  placeholder?: string; // Placeholder text
  options?: string[]; // Options for select dropdown (if type is "select")
  value?: string; // Current value
  onChange?: (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => void; // Change handler
  id?: string; // Input id
  multiple?: boolean; // Allow multiple files (if type is "file")
  style?: React.CSSProperties; // Style object
};

const FormInput: React.FC<FormInputProps> = ({
  type = "text",
  placeholder,
  name,
  options = [],
  value,
  onChange,
  id,
  multiple,
  style,
}) => {
  if (type === "select") {
    return (
      <select
        value={value}
        onChange={onChange}
        className="form-select"
        style={style}
      >
        <option disabled value="">
          {placeholder}
        </option>
        {options.map((option, index) => (
          <option key={index} value={option}>
            {option}
          </option>
        ))}
      </select>
    );
  } else if (type === "textarea") {
    return (
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        name={name}
        id={id}
        className="form-textarea"
      />
    );
  } else {
    return (
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        name={name}
        id={id}
        className="form-input"
        multiple={multiple}
      />
    );
  }
};

export default FormInput;
