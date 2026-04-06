import { useForm } from "react-hook-form";
import type { FieldValues } from "react-hook-form";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import http from "../../api/http";
import { useEffect, useState } from "react";
import BackButton from "../../components/UI/Button";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import { Button } from "@material-tailwind/react";
import type { AxiosError } from "axios";
import type { IAnnouncement } from "./AnnouncementDashboard";
import OneTimePassword from "../../components/Input/OneTimePasswordComponent";

function CreateAnnouncement() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const [data, setData] = useState([]);

  console.log(data, "checking here");
  const onSubmit = async (data: FieldValues) => {
    try {
      await http.post(`/announcement/create`, data);
      toast.success("Leave created");
      navigate(-1);
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message?: string }>;
      if (axiosError.response?.data?.message) {
        toast.error(axiosError.response.data.message);
      } else {
        toast.error("Failed to update user");
      }
    }
  };
  return (
    <div className="flex justify-center w-full h-screen border border-gray-300">
      <form className="" onSubmit={handleSubmit(onSubmit)}>
        <div className="flex justify-between">
          <ToastContainer />
          <h2 className="text-blue-700 text-2xl w-full mt-4">
            Create Announcement
          </h2>
          <BackButton btnName="Back" />
        </div>
        <div className="mb-5 mt-5">
          <label
            htmlFor="presence"
            className="block mb-2.5 text- font-medium text-heading mt-2"
          >
            Enter title
          </label>
          <input type="text" {...register("title")} className="rounded-sm" />
          <div className="mt-2">
            <label htmlFor="">Select leave date</label>
            <div
              id="date-range-picker"
              date-rangepicker
              className="flex items-center"
            >
              <div className="relative">
                <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                  <svg
                    className="w-4 h-4 text-body"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M4 10h16m-8-3V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Zm3-7h.01v.01H8V13Zm4 0h.01v.01H12V13Zm4 0h.01v.01H16V13Zm-8 4h.01v.01H8V17Zm4 0h.01v.01H12V17Zm4 0h.01v.01H16V17Z"
                    />
                  </svg>
                </div>
                <input
                  id="datepicker-range-start"
                  {...register("startDate")}
                  type="date"
                  className="block w-full ps-9 pe-3 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand px-3 py-2.5 shadow-xs placeholder:text-body"
                  placeholder="Select date start"
                />
              </div>
              <span className="mx-4 text-body">to</span>
              <div className="relative">
                <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                  <svg
                    className="w-4 h-4 text-body"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M4 10h16m-8-3V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Zm3-7h.01v.01H8V13Zm4 0h.01v.01H12V13Zm4 0h.01v.01H16V13Zm-8 4h.01v.01H8V17Zm4 0h.01v.01H12V17Zm4 0h.01v.01H16V17Z"
                    />
                  </svg>
                </div>
                <input
                  id="datepicker-range-end"
                  {...register("endDate")}
                  type="date"
                  className="block w-full ps-9 pe-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand px-3 shadow-xs placeholder:text-body"
                  placeholder="Select date end"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mb-5">
          <label
            htmlFor="description"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Message
          </label>
          <label
            htmlFor="description"
            className="block mb-2.5 text-sm font-medium text-heading"
          ></label>
          <textarea
            id="leaveReason"
            {...register("message")}
            rows={4}
            className="w-full rounded-lg"
            placeholder="Write your message here..."
          ></textarea>
        </div>
        <Button type="submit" name="submit" color="blue">
          Create
        </Button>
      </form>
    </div>
  );
}

export default CreateAnnouncement;
