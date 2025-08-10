import React from "react";
import PropTypes from "prop-types";
import "./Button.css"; // Import styles for the button

const Button = ({
  label,
  onClick,
  type = "button",
  disabled = false,
  className = "",
}) => {
  return (
    <button
      type={type}
      className={`button ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
};

Button.propTypes = {
  label: PropTypes.string.isRequired, // Text to display on the button
  onClick: PropTypes.func, // Function to call on button click
  type: PropTypes.oneOf(["button", "submit", "reset"]), // Button type
  disabled: PropTypes.bool, // Disable the button
  className: PropTypes.string, // Additional CSS classes
};

export default Button;
