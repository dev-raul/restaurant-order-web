import dayjs from "dayjs";

export function formatDateSchedule(date?: string) {
  if (!date) return "";

  const now = dayjs();
  const dateJs = dayjs(date);

  const difMin = Math.abs(dateJs.diff(now, "m"));
  const difDay = Math.abs(dateJs.diff(now, "d"));
  const difHour = Math.abs(dateJs.diff(now, "h"));

  if (difMin <= 2) return "agora";

  if (difMin < 60) return `à ${difMin} minutos atrás`;

  if (difHour < 24) return `à ${difHour} horas atrás`;

  if (difDay > 1 && difDay < 10) return `à ${difDay} dia(s)`;

  return dayjs(date).format("DD/MM/YYYY [às] H:mm");
}

export function formatDate(date?: string, formatter = "DD/MM/YYYY") {
  if (!date) return "";

  return dayjs(date).format(formatter);
}
