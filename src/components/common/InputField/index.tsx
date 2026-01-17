import { Controller, useFormContext } from "react-hook-form";
import type { FieldValues, RegisterOptions } from "react-hook-form";
import styles from "./styles.module.css";

type InputFieldProps = {
  name: string;
  label: string;
  placeholder?: string;
  type?: React.HTMLInputTypeAttribute;
  validationObject?: RegisterOptions<FieldValues, string>;
};

export const InputField = ({
  name,
  label,
  placeholder,
  type = "text",
  validationObject,
}: InputFieldProps) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      rules={validationObject}
      render={({ field, fieldState }) => (
        <div className={styles.wrapper}>
          <label className={styles.label}>{label}</label>

          <input
            {...field}
            type={type}
            placeholder={placeholder}
            className={`${styles.input} ${
              fieldState.error ? styles.inputError : ""
            }`}
          />

          {fieldState.error?.message && (
            <span className={styles.errorText}>{fieldState.error.message}</span>
          )}
        </div>
      )}
    />
  );
};
