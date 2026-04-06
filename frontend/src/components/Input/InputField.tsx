import { Input, Typography } from '@material-tailwind/react'
import { Controller, useFormContext } from 'react-hook-form'

interface ICustomInput {
  name: string
  label?: string
  placeholder?: string
  disabled?: boolean
  required?:boolean
  type?: string
}

function InputField(props: ICustomInput) {
  const { control } = useFormContext()

  return (
    <Controller
      name={props.name}
      control={control}
      render={({ field, fieldState }) => (
        <div className="flex flex-col gap-1">
          {props.label && (
            <Typography className={`text-sm text-gray-700 ${
        props.required
          ? "after:content-['*'] after:ml-0.5 after:text-red-500"
          : ""
      }`}>
              {props.label}
            </Typography>
          )}

          <Input
            {...field}
            type={props.type ?? 'text'}
            placeholder={props.placeholder}
            disabled={props.disabled}
            error={!!fieldState.error}
            labelProps={{
              className: 'before:content-none after:content-none',
            }}
          />

          {fieldState.error && (
            <Typography className="text-xs text-red-500">
              {fieldState.error.message}
            </Typography>
          )}
        </div>
      )}
    />
  )
}

export default InputField
