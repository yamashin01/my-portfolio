const formatter = new Intl.DateTimeFormat("ja-JP", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "Asia/Tokyo",
});

/** ISO 8601 の日時を「2027/01/10」の形式にする */
export function formatDate(iso: string) {
  return formatter.format(new Date(iso));
}
