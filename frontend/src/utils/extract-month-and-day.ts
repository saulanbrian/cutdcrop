const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export default function extractMonthAndDay(dateText: string) {
  const date = dateText.split("T")[0];
  const [, month, day] = date.split("-");
  const monthName = MONTHS[Number(month) - 1];
  if (!monthName || !day) return dateText;

  return `${monthName} ${Number(day)}`;
}
