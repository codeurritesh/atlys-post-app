import styles from "./styles.module.css";
import React from "react";

type ButtonProps = {
  label: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = ({ label, type = "button", ...rest }: ButtonProps) => {
  return (
    <button type={type} {...rest} className={styles.buttonWrapper}>
      {label}
    </button>
  );
};
