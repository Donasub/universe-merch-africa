export function naira(amount: number) {
  return "₦" + Math.round(amount).toLocaleString("en-NG");
}

export function formatDate(d: Date | number | null | undefined, withTime = false) {
  if (!d) return "—";
  const date = typeof d === "number" ? new Date(d) : d;
  return date.toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  });
}

export function plural(n: number, word: string, pluralWord = word + "s") {
  return `${n} ${n === 1 ? word : pluralWord}`;
}
