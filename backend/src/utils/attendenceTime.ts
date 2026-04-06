export function isAttendanceWindowOpen(): boolean {
  const now = new Date();

  const start = new Date(now);
  start.setHours(8, 0, 0, 0);

  const end = new Date(now);
  end.setHours(10, 0, 0, 0);

  return now >= start && now <= end;
}
