import React from "react";
import PropTypes from "prop-types";
import styles from "./Tag.module.css";

export default function Tag({ children, className = "", ...props }) {
  return (
    <span className={`${styles.tag} ${className}`} {...props}>
      {children}
    </span>
  );
}

Tag.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};
