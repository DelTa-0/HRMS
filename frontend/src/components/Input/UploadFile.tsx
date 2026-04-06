import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import SortDownIcon from "@rsuite/icons/SortDown";

interface UploadFileProps {
  name: string;
  label?: string;
  accept?: string;
}

function UploadFile({ name, label, accept }: UploadFileProps) {
  const { control } = useFormContext();

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={name} className="text-sm text-blue-gray-700">
          {label}
        </label>
      )}

      <Controller
        name={name}
        control={control}
        defaultValue={null}
        render={({ field, fieldState }) => (
          <>
            <input
              type="file"
              id={name}
              name={name}
              accept={accept}
              onChange={(e) => field.onChange(e.target.files?.[0] ?? null)}
              className="border border-blue-gray-200 rounded-xl px-3 py-2 text-sm"
            />
            {fieldState.error && (
              <span className="text-xs text-red-500 mt-1">
                {fieldState.error.message}
              </span>
            )}
          </>
        )}
      />
    </div>
  );
}

export default UploadFile;
