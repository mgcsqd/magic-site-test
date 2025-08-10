import React from "react";
import PropTypes from "prop-types";
import styles from "./Button.module.css";

const Button = ({
  children,
  label,
  onClick,
  type = "button",
  disabled = false,
  className = "",
  variant = "",
}) => {
  const variantClass = variant && styles[variant] ? styles[variant] : "";
  return (
    <button
      type={type}
      className={`${variantClass} ${className}`.trim()}
      onClick={onClick}
      disabled={disabled}
    >
      {children || label}
    </button>
  );
};

Button.propTypes = {
  children: PropTypes.node,
  label: PropTypes.string,
  onClick: PropTypes.func,
  type: PropTypes.oneOf(["button", "submit", "reset"]),
  disabled: PropTypes.bool,
  className: PropTypes.string,
  variant: PropTypes.string,
};

export default Button;
