import { INTEGER } from "@sequelize/core/lib/abstract-dialect/data-types";

export type ICalander = {
  date_id: Date;
  year: INTEGER;
  month: INTEGER;
  day: INTEGER;
  is_weekend: boolean;
  is_holiday: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};
export type ICalanderCreationAttributes = Omit<
  ICalander,
  "date_id" | "createdAt" | "updatedAt"
>;
