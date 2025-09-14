"use client";

import { Control, FieldValues, Path } from "react-hook-form";
import { format } from "date-fns";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/Form";
import { Button } from "@/components/ui/Button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/Popover";
import { Calendar } from "@/components/ui/Calendar";
import { CalendarIcon } from "lucide-react";

type Props<TFieldValues extends FieldValues> = {
  control: Control<TFieldValues>;
  name: Path<TFieldValues>;
  label?: string;
  placeholder?: string;
  dateFormat?: string;
  disabled?: boolean;
  withTime?: boolean;
  timeLabel?: string;
};

export function FormDatePicker<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  placeholder = "Pilih tanggal",
  dateFormat: df = "yyyy-MM-dd",
  disabled,
  withTime = false,
  timeLabel = "Waktu",
}: Props<TFieldValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        const valueStr = (field.value as string) || "";
        const timeMatch = valueStr.match(/\b(\d{2}:\d{2})\b/);
        const timeValue = timeMatch?.[1] ?? "";
        // Extract date-only portion by splitting at space (fallback to valueStr if ISO only)
        const datePart = valueStr.split(" ")[0];
        const dateValue = datePart ? new Date(datePart) : undefined;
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
                    {dateValue ? format(dateValue, df) + (withTime && timeValue ? ` ${timeValue}` : "") : placeholder}
                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                  </Button>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent align="start" className="p-2 space-y-2">
                <Calendar
                  mode="single"
                  selected={dateValue}
                  onSelect={(d) => {
                    if (!d) return field.onChange("");
                    const dateText = format(d, df);
                    field.onChange(withTime && timeValue ? `${dateText} ${timeValue}` : dateText);
                  }}
                />
                {withTime ? (
                  <div className="flex items-center gap-2">
                    <FormLabel className="text-xs text-muted-foreground">{timeLabel}</FormLabel>
                    <input
                      type="time"
                      value={timeValue}
                      onChange={(e) => {
                        const t = e.target.value;
                        if (dateValue) {
                          const dateText = format(dateValue, df);
                          field.onChange(t ? `${dateText} ${t}` : dateText);
                        } else {
                          // if no date picked yet, keep time only until date chosen
                          field.onChange(t);
                        }
                      }}
                      className="border rounded-md px-2 py-1 text-sm"
                    />
                  </div>
                ) : null}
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
