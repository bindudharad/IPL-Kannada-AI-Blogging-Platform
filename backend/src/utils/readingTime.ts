export function getReadingTime(content: string[]) {
  const words = content.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
}

