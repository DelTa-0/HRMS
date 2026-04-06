import { useForm } from "react-hook-form";
import type { FieldValues } from "react-hook-form";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import http from "../../api/http";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import { Button, Dialog } from "@material-tailwind/react";
import React from "react";
import type { AxiosError } from "axios";

export interface IEventType {
  id: number;
  name: string;
  color: string;
  canChange: boolean;
}

function CreateHoliday({ date }: { date: Date }) {
  const { register, handleSubmit } = useForm();
  const [errorMsg, setErrorMsg] = useState<string | undefined>();
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [eventType, setEventType] = useState<IEventType[]>([]);
  console.log(data, "checking here");

  useEffect(() => {
    const fetchEventTypes = async () => {
      try {
        const res = await http.get("/event/get-events");
        setEventType(res.data.data);
        console.log(
          res.data.data,
          "checking data from backedn in createHoliday",
        );
      } catch (error) {
        console.log(error);
      }
    };
    fetchEventTypes();
  }, []);
  console.log(eventType, "event type check");

  const onSubmit = async (data: FieldValues) => {
    try {
      data.holidayDate = date;
      console.log(data, "data from create holiday");
      await http.post(`/holiday/add`, data);
      toast.success("Holiday added for the day");
      navigate("/holiday-calander");
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message?: string }>;
      if (axiosError.response?.data?.message) {
        toast.error(axiosError.response.data.message);
        console.log(axiosError.response.data.message);
      } else {
        toast.error("Failed to add holiday");
      }
    }
  };

  return (
    <div className="flex justify-center w-full rounded-2xl border border-gray-300 bg-gray-300">
      <form className="" onSubmit={handleSubmit(onSubmit)}>
        <ToastContainer />
        <h2 className="text-gray-800 text-2xl mt-4">
          <b>Create Holiday detail</b>
        </h2>
        <label
          htmlFor="event-type"
          className="block mb-2.5 text- font-medium text-heading mt-2"
        >
          Select event type
        </label>
        <select
          id="presence"
          {...register("eventTypeId")}
          className="block w-full px-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body"
        >
          <option className="text-black" value="">
            Choose a type
          </option>
          {eventType?.map((event: IEventType) => (
            <option value={`${event.id}`} className="text-black">
              {event.name}
            </option>
          ))}
        </select>
        <div>
          <label
            htmlFor="title"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Title
          </label>
          <input type="text" {...register("title")} />
        </div>
        <div className="mb-5 w-full">
          <label
            htmlFor="description"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Holiday description
          </label>
          <label
            htmlFor="description"
            className="block mb-2.5 text-sm font-medium text-heading"
          ></label>
          <textarea
            id="leaveReason"
            {...register("description", { required: false })}
            rows={4}
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full p-3.5 shadow-xs placeholder:text-body"
            placeholder="Holday reason..."
          ></textarea>
        </div>
        <Button type="submit" name="submit" color="blue" className="mb-2">
          Create
        </Button>
      </form>
    </div>
  );
}

export default CreateHoliday;
