import { useState } from "react";
import {
  Menu,
  MenuHandler,
  MenuList,
  MenuItem,
  Button,
  Typography,
} from "@material-tailwind/react";
import { Controller, useFormContext } from "react-hook-form";
import type ICustomInput from "./InputField";

const COUNTRIES = ["Nepal (+977)", "Germany (+49)", "Spain (+34)", "USA (+1)"];
const CODES = ["+977", "+49", "+34", "+1"];

interface PhoneFieldProps extends Omit<typeof ICustomInput, "type"> {
  countryCodeFieldName: string;
  name: string;
  label?:string;
  placeholder?:string;
  disabled?:boolean;
  width?:string;
  required?:boolean
}

function PhoneField({
  label = "Enter Phone Number",
  placeholder = "984*******",
  disabled,
  width = "100%",
  name,
  countryCodeFieldName,
  required=true
}: PhoneFieldProps) {
  const { control, setValue, formState } = useFormContext();
  const [countryIndex, setCountryIndex] = useState(0);

  const handleCountryChange = (index: number) => {
    setCountryIndex(index);
    setValue(countryCodeFieldName, CODES[index], {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <Typography className={`text-sm text-gray-700 ${
        required
          ? "after:content-['*'] after:ml-0.5 after:text-red-500"
          : ""
      }`}>{label}</Typography>
      )}

      <div className="flex w-full relative">
        {/* Country selector */}
        <Menu placement="bottom-start">
          <MenuHandler>
            <Button
              type="button"
              ripple={false}
              variant="text"
              color="blue-gray"
              className="h-10 w-16 shrink-0 rounded-r-none border border-r-0 border-blue-gray-200 bg-transparent px-3"
            >
              {CODES[countryIndex]}
            </Button>
          </MenuHandler>
          <MenuList>
            {COUNTRIES.map((country, index) => (
              <MenuItem key={country} onClick={() => handleCountryChange(index)}>
                {country}
              </MenuItem>
            ))}
          </MenuList>
        </Menu>

        {/* Phone number input */}
        <Controller
          name={name}
          control={control}
          defaultValue=""
          render={({ field, fieldState }) => (
            <input
              {...field}
              type="tel"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={12}
              placeholder={placeholder}
              disabled={disabled}
              style={{
                width,
                height: "40px",
                fontSize: "13px",
                letterSpacing: "1px",
                background: disabled ? "#e0e0e0" : "#fff",
              }}
              className={`block w-full rounded-l-none border px-3 py-2 focus:outline-none 
                ${
                  fieldState.error
                    ? "border-red-500"
                    : "border-blue-gray-200 focus:border-gray-900"
                }`}
            />
          )}
        />
      </div>

      {/* Error message */}
      {formState.errors[name] && (
        <Typography className="text-xs text-red-500 mt-1">
          {formState.errors[name]?.message as string}
        </Typography>
      )}
    </div>
  );
}

export default PhoneField;
