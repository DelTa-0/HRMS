import { Controller, useFormContext } from 'react-hook-form'
import { Input, Typography } from '@material-tailwind/react'

interface DateFieldProps {
  name: string
  label?: string
  required?:boolean
}

export default function DateField({ name, label,required }: DateFieldProps) {
  const { control } = useFormContext()

  return (
    <div className="flex flex-col gap-1">
      {label && <Typography className={`text-sm text-gray-700 ${
        required
          ? "after:content-['*'] after:ml-0.5 after:text-red-500"
          : ""
      }`}>{label}</Typography>}

      <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => (
          <input
            type="date"
            {...field}
          />
        )}
      />
    </div>
  )
}
