export function getAcronym(name?: string) {
  if (!name) return "";

  const words = name.split(" ");

  if (words?.length > 1)
    return `${words?.[0]?.[0]}${words?.[1]?.[0]}`?.toUpperCase();

  return words?.[0]?.substring(0, 2)?.toUpperCase();
}
