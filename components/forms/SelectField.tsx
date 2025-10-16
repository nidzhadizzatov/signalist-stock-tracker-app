import { Label } from '@radix-ui/react-label'
import React from 'react'
import { Controller } from 'react-hook-form'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select" 
const SelectField = ({name,label,   placeholder, options, control, error, required = false }:SelectFieldProps) => {
  return (
    <div className='space-y-2'>
      <Label htmlFor={name} className='form-label'> 
        {label}
      </Label>
      <Controller
        name={name}
        control={control}
        rules={{ required: required ? `Please select ${label.toLocaleLowerCase()}` : false }}
        render={({ field }) => (
          <Select
            onValueChange={field.onChange}
            value={field.value}
            defaultValue={field.value}
          >
            <SelectTrigger className="select-trigger w-[180px]">
              <SelectValue placeholder={placeholder || "Select an option"} />
            </SelectTrigger>
            <SelectContent className='bg-gray-800 border-gray-600 text-white'>
              {options?.map((option: { value: string; label: string }) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
      {error && <span className="text-red-500 text-xs">{error}</span>}
    </div>
  )
}

export default SelectField
