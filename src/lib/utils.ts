type ClassDictionary = Record<string, boolean | string | number | null | undefined>;
type ClassArray = ClassValue[];
type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | ClassDictionary
  | ClassArray;

const toClass = (value: ClassValue): string => {
  if (!value) return "";

  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }

  if (Array.isArray(value)) {
    return value.map(toClass).filter(Boolean).join(" ");
  }

  return Object.entries(value)
    .filter(([, condition]) => Boolean(condition))
    .map(([className]) => className)
    .join(" ");
};

export function cn(...inputs: ClassValue[]) {
  return inputs.map(toClass).filter(Boolean).join(" ");
}
