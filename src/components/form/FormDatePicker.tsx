"use client";

import { Control, FieldValues, Path } from "react-hook-form";
import { format } from "date-fns";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Button } from "@/components/ui/Button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/Popover";
import { Calendar } from "@/components/ui/Calendar";

type Props<TFieldValues extends FieldValues> = {
  control: Control<TFieldValues>;
  name: Path<TFieldValues>;
  label?: string;
  placeholder?: string;
  dateFormat?: string;
  disabled?: boolean;
};

export function FormDatePicker<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  placeholder = "Pilih tanggal",
  dateFormat: df = "yyyy-MM-dd",
  disabled,
}: Props<TFieldValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        const dateValue = field.value ? new Date(field.value as string) : undefined;
        return (
          <FormItem>
            {label ? <FormLabel>{label}</FormLabel> : null}
            <Popover>
              <PopoverTrigger asChild>
                <FormControl>
                  <Button
                    variant="outline"
                    type="button"
                    className="w-full justify-start font-normal"
                    disabled={disabled}
                  >
                    {dateValue ? format(dateValue, df) : placeholder}
                  </Button>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent align="start" className="p-0">
                <Calendar
                  mode="single"
                  selected={dateValue}
                  onSelect={(d) => field.onChange(d ? format(d, df) : "")}
                />
              </PopoverContent>
            </Popover>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
}

export default FormDatePicker;
