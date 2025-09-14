"use client";

import * as React from "react";
import { CheckIcon, ChevronsUpDownIcon, Loader2Icon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/Command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/Popover";

export type ComboOption = { value: string | number; label: string };

type ComboboxProps = {
  value?: string | number | null;
  onChange?: (value: string | number | null, option?: ComboOption) => void;
  options: ComboOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  disabled?: boolean;
  className?: string; // trigger button classes
  contentClassName?: string; // popover content classes
  id?: string;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
  loading?: boolean;
};

export default function Combobox({
  value,
  onChange,
  options,
  placeholder = "Pilih...",
  searchPlaceholder = "Cari...",
  emptyMessage = "Tidak ada data.",
  disabled,
  className,
  contentClassName,
  id,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
  loading = false,
}: ComboboxProps) {
  const [open, setOpen] = React.useState(false);

  const selected = React.useMemo(() => options.find((o) => String(o.value) === String(value ?? "")), [options, value]);

  const handleSelect = (currentValue: string) => {
    const opt = options.find((o) => String(o.value) === currentValue);
    const nextVal = opt ? opt.value : null;

    if (currentValue === String(value ?? "")) {
      onChange?.(null, undefined);
    } else {      
      onChange?.(nextVal, opt);
    }
    
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          id={id}
          aria-invalid={ariaInvalid}
          aria-describedby={ariaDescribedBy}
          className={cn(
            "w-full justify-between", 
            !value && "text-muted-foreground",
            className)}
        >
          {selected ? selected.label : placeholder}
          {loading ? (
            <Loader2Icon className="opacity-50 animate-spin" />
          ) : (
            <ChevronsUpDownIcon className="opacity-50" />
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className={cn("w-[--radix-popover-trigger-width] p-0", contentClassName)} align="start">
        <Command>
          <CommandInput className="w-full" placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyMessage}</CommandEmpty>
            <CommandGroup>
              {options.map((o) => (
                <CommandItem key={String(o.value)} value={String(o.label)} onSelect={() => handleSelect(String(o.value))}>
                  {o.label}
                  <CheckIcon className={cn("ml-auto", String(value ?? "") === String(o.value) ? "opacity-100" : "opacity-0")} />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
