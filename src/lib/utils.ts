import { twMerge } from "tailwind-merge";

type ClassValue = string | number | false | null | undefined | ClassDictionary | ClassArray;
type ClassDictionary = Record<string, boolean | undefined | null>;
type ClassArray = ClassValue[];

function clsxLite(...inputs: ClassValue[]): string {
  const classes: string[] = [];

  const toVal = (mix: ClassValue): void => {
    if (!mix) return;
    if (typeof mix === "string" || typeof mix === "number") {
      classes.push(String(mix));
      return;
    }
    if (Array.isArray(mix)) {
      mix.forEach(toVal);
      return;
    }
    if (typeof mix === "object") {
      for (const [key, value] of Object.entries(mix)) {
        if (value) classes.push(key);
      }
    }
  };

  inputs.forEach(toVal);
  return classes.join(" ");
}

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsxLite(...inputs));
}

