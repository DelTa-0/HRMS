async function getStartAndEnd(date: Date | string) {
    const inputDate = typeof date === "string" ? new Date(date) : date;
    if (isNaN(inputDate.getTime())) {
      throw new Error("Invalid date provided");
    }
    const year = inputDate.getFullYear();
    const month = inputDate.getMonth();
    const startOfMonth = new Date(year, month, 1);
    const endOfMonth = new Date(year, month + 1, 0);
    const start = startOfMonth.toISOString().split("T")[0];
    const end = endOfMonth.toISOString().split("T")[0];
    return { start, end };
  }

  export default getStartAndEnd
  