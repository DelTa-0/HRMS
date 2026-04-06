declare module "flowbite-datepicker/DateRangePicker" {
  export interface DateRangePickerOptions {
    format?: string;
    autohide?: boolean;
    calendars?: number;
    orientation?: string;
    todayHighlight?: boolean;
    weekStart?: number;
  }

  export default class DateRangePicker {
    constructor(
      element: HTMLElement,
      options?: DateRangePickerOptions
    );
    show(): void;
    hide(): void;
    destroy(): void;
  }
}