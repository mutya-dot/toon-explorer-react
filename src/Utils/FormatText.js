export function toTitleCase(text) {
  if (!text || typeof text !== "string") return "";
  return text
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}