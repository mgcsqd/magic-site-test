import React from "react";
import PropTypes from "prop-types";
import styles from "./Input.module.css";

export default function Input({ label, placeholder, description, ...props }) {
  const inputId = React.useId();
  return (
    <div className={styles.wrapper}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={styles.input}
        placeholder={placeholder}
        aria-describedby={description ? `${inputId}-desc` : undefined}
        {...props}
      />
      {description && (
        <div id={`${inputId}-desc`} className={styles.description}>
          {description}
        </div>
      )}
    </div>
  );
}

Input.propTypes = {
  label: PropTypes.string,
  placeholder: PropTypes.string.isRequired,
  description: PropTypes.string,
};
