import { Label } from '@radix-ui/react-label'
import React, { useMemo } from 'react'
import { Control, Controller, FieldValues } from 'react-hook-form'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import countryList from 'react-select-country-list'

interface CountrySelectFieldProps {
  name: string
  label: string
  placeholder?: string
  control: Control<FieldValues>
  error?: string
  required?: boolean
  className?: string
}

const CountrySelectField = ({
  name,
  label,
  placeholder,
  control,
  error,
  required = false,
  className = ""
}: CountrySelectFieldProps) => {
  const countryOptions = useMemo(() => {
    const countries = countryList().getData()
    return countries.map(country => ({
      value: country.value,
      label: country.label
    }))
  }, [])

  return (
    <div className={`space-y-2 ${className}`}>
      <Label htmlFor={name} className='form-label text-sm font-medium'> 
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      <Controller
        name={name}
        control={control}
        rules={{ required: required ? `Please select a country` : false }}
        render={({ field }) => (
          <Select
            onValueChange={field.onChange}
            value={field.value}
            defaultValue={field.value}
          >
            <SelectTrigger className={`w-full ${error ? 'border-red-500' : ''}`}>
              <SelectValue placeholder={placeholder || "Select a country"} />
            </SelectTrigger>
            <SelectContent className="max-h-[300px]">
              {countryOptions.map((option) => (
                <SelectItem 
                  key={option.value} 
                  value={option.value}
                  className="focus:bg-gray-900"  
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
      {error && (
        <span className="text-red-500 text-xs block mt-1">
          {error}
        </span>
      )}
    </div>
  )
}

export default CountrySelectField