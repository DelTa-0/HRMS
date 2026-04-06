import { DateRangePicker, Stack } from "rsuite";
import { useSearchParams } from "react-router-dom";
import { subDays } from "date-fns/subDays";
import { startOfWeek } from "date-fns/startOfWeek";
import { endOfWeek } from "date-fns/endOfWeek";
import { addDays } from "date-fns/addDays";
import { startOfMonth } from "date-fns/startOfMonth";
import { endOfMonth } from "date-fns/endOfMonth";
import { addMonths } from "date-fns/addMonths";
import { date } from "yup";

const predefinedBottomRanges = [
  {
    label: "Today",
    value: [new Date(), new Date()] as [Date, Date],
  },
  {
    label: "Yesterday",
    value: [addDays(new Date(), -1), addDays(new Date(), -1)] as [Date, Date],
  },
  {
    label: "This week",
    value: [startOfWeek(new Date()), endOfWeek(new Date())] as [Date, Date],
  },
  {
    label: "Last 7 days",
    value: [subDays(new Date(), 6), new Date()] as [Date, Date],
  },
  {
    label: "Last 30 days",
    value: [subDays(new Date(), 29), new Date()] as [Date, Date],
  },
  {
    label: "This month",
    value: [startOfMonth(new Date()), new Date()] as [Date, Date],
  },
  {
    label: "Last month",
    value: [
      startOfMonth(addMonths(new Date(), -1)),
      endOfMonth(addMonths(new Date(), -1)),
    ] as [Date, Date],
  },
  {
    label: "This year",
    value: [new Date(new Date().getFullYear(), 0, 1), new Date()] as [
      Date,
      Date
    ],
  },
  {
    label: "Last year",
    value: [
      new Date(new Date().getFullYear() - 1, 0, 1),
      new Date(new Date().getFullYear(), 0, 0),
    ] as [Date, Date],
  },
  {
    label: "All time",
    value: [new Date(new Date().getFullYear() - 1, 0, 1), new Date()] as [
      Date,
      Date
    ],
  },
  {
    label: "Clear",
    value: null,
  },
];

const DateRange = () => {
const currentDate = new Date();
const defaultDateRange: [Date, Date] = [currentDate, currentDate];
  const [searchParams, setSearchParams] = useSearchParams();
  const onChangeDate = (value: [Date, Date] | null) => {
    if (value && value[0] && value[1]) {
      const getDate = (date: Date) => {
        const year=date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const day = date.getDate().toString().padStart(2, '0');
        return `${year}-${month}-${day}`;
      };
      
      searchParams.set("start_date", getDate(value[0]));
      searchParams.set("end_date", getDate(value[1]));
      setSearchParams(searchParams);
    }
  };
  return (
    <Stack direction="column" spacing={8} alignItems="flex-start">
      <DateRangePicker
        character=" To "
        ranges={predefinedBottomRanges}
        placeholder="Select date range"
        w={300}
        onShortcutClick={(shortcut, event) => {
          console.log(shortcut);
        }}
        onChange={onChangeDate}
        defaultValue={defaultDateRange}
      />
    </Stack>
  );
};

export default DateRange;
