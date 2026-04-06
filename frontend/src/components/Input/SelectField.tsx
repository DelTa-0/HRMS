import React from "react";
import { Select, Option, Typography } from "@material-tailwind/react";
import { Controller, useFormContext } from "react-hook-form";

type SelectOption = { label: string; value: string };

interface SelectFieldProps {
  name: string;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  options?: SelectOption[];
  className?: string;
  width?: string;
  required?: boolean;
}

const SelectField: React.FC<SelectFieldProps> = ({
  name,
  label,
  placeholder,
  disabled,
  options,
  className,
  width = "100%",
  required,
}) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  if (!name) {
    console.warn("SelectField: `name` prop is required.");
    return null;
  }

  const hasError = !!errors?.[name];

  return (
    <div className="flex flex-col" style={{ width }}>
      {label && (
        <Typography
          variant="small"
          color="blue-gray"
          className={`text-sm text-gray-700 ${
            required
              ? "after:content-['*'] after:ml-0.5 after:text-red-500"
              : ""
          }`}
        >
          {label}
        </Typography>
      )}

      <Controller
        name={name}
        control={control}
        defaultValue=""
        render={({ field }) => (
          <Select
            label={placeholder}
            value={(field.value as string) ?? ""}
            onChange={(val) => field.onChange(val ?? "")}
            onBlur={field.onBlur}
            disabled={disabled}
            error={hasError}
            className={className}
          >
            {options.map((opt) => (
              <Option key={opt.value} value={opt.value}>
                {opt.label}
              </Option>
            ))}
          </Select>
        )}
      />

      {hasError && (
        <div className="text-red-600 text-sm mt-1">
          {errors?.[name]?.message as string}
        </div>
      )}
    </div>
  );
};

export default SelectField;
