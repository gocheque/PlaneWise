const STATUS_FR: Record<string, string> = {
  registered: "Immatriculé",
  active: "En service",
  operational: "En service",
  stored: "Stocké",
  parked: "Stocké",
  scrapped: "Détruit",
  broken: "Détruit",
  "written off": "Radié",
  writtenoff: "Radié",
  "written-off": "Radié",
  preserved: "Préservé",
  "on order": "En commande",
  destroyed: "Détruit",
};

export function translateStatus(raw?: string): string | undefined {
  if (!raw) return undefined;
  const cleaned = raw.replace(/\s+/g, " ").trim();
  if (!cleaned) return undefined;
  return STATUS_FR[cleaned.toLowerCase()] ?? cleaned;
}

export function formatType(raw?: string): string | undefined {
  if (!raw) return undefined;
  let value = raw.replace(/\s+/g, " ").trim();
  value = value.replace(/^(\d{4})\s+/, "");
  value = value.replace(/\b(A\d{3})\s+(\d{2,3})\b/i, "$1-$2");
  value = value.replace(/\b(\d{3})\s+(\d)\b/, "$1-$2");
  return value || undefined;
}

export function parseYearPrefix(model?: string): {
  year?: number;
  rest?: string;
} {
  if (!model) return {};
  const match = model.trim().match(/^(\d{4})\s+(.+)$/);
  if (!match) return { rest: model.trim() };
  const year = Number(match[1]);
  if (year < 1903 || year > 2100) return { rest: model.trim() };
  return { year, rest: match[2] };
}

export function ageFromYear(year?: number, now = new Date()): number | undefined {
  if (!year) return undefined;
  const age = now.getUTCFullYear() - year;
  if (age < 0 || age > 120) return undefined;
  return age;
}

export function formatDeliveryDate(raw?: string): string | undefined {
  if (!raw) return undefined;
  const value = raw.trim();
  if (!value) return undefined;
  const yyyymm00 = value.match(/^(\d{4})-(\d{2})-00$/);
  if (yyyymm00) return `${yyyymm00[1]}-${yyyymm00[2]}`;
  const yyyymmdd = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (yyyymmdd) return value;
  return value;
}

export function formatAge(ageYears?: number, yearBuilt?: number): string | undefined {
  if (ageYears == null && yearBuilt == null) return undefined;
  if (ageYears == null) return String(yearBuilt);
  const years = ageYears === 1 ? "1 an" : `${ageYears} ans`;
  return yearBuilt != null ? `${years} (${yearBuilt})` : years;
}
