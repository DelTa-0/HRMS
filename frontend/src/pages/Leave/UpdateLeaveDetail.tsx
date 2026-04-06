import { useForm } from "react-hook-form";
import type { FieldValues } from "react-hook-form";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import http from "../../api/http";
import { useEffect, useState } from "react";
import Button from "../../components/UI/Button";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import type { ILeaveDetail } from "./LeaveApproval";
import { string } from "yup";
import type { AxiosError } from "axios";

function UpdateLeaveDetail() {
  const { userId } = useParams();
  const { register, handleSubmit, setValue } = useForm();
  const [searchParams, setSearchParams] = useSearchParams();
  const start_date = searchParams.get("start_date");
  const end_date = searchParams.get("end_date");
  const navigate = useNavigate();
  const [data, setData] = useState<ILeaveDetail>();
  useEffect(() => {
    const fetchUsers = async () => {
      const res = await http.get(
        `leave-detail/${userId}?start_date=${start_date}&end_date=${end_date}`,
      );
      const leaveData = res.data.data;
      setData(leaveData);
      if (leaveData?.leaveStatus) {
        setValue("leaveStatus", leaveData.leaveStatus, {
          shouldDirty: false,
          shouldTouch: false,
        });
      }
      if (leaveData?.leaveReason) {
        setValue("leaveReason", leaveData.leaveReason);
      }
    };
    fetchUsers();
  }, [userId, start_date, setValue]);
  console.log(data, "checking here");
  const onSubmit = async (data: FieldValues) => {
    try {
      await http.put(
        `/leave-detail/update/${userId}?start_date=${start_date}&end_date=${end_date}`,
        data,
      );
      toast.success("Leave updated!");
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
    <div className=" ">
      <form className="max-w-sm mx-auto" onSubmit={handleSubmit(onSubmit)}>
        <ToastContainer />
        <h2 className="text-black text-2xl">
          <b>Update leave detail</b>
        </h2>
        <Button btnName="back" />
        <div className="mb-5 mt-5">
          <label
            htmlFor="presence"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Select status
          </label>
          <select
            id="presence"
            {...register("leaveStatus")}
            className="block w-full px-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body"
          >
            <option className="text-black" value="">
              Choose a type
            </option>
            <option value="APPROVED" className="text-black">
              approved
            </option>
            <option value="REJECTED" className="text-black">
              rejected
            </option>
            <option value="PENDING" className="text-black">
              Pending
            </option>
            <option value="CANCELLED" className="text-black">
              Cancelled
            </option>
          </select>
        </div>

        <div className="mb-5">
          <label
            htmlFor="description"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Leave Reason
          </label>
          <label
            htmlFor="description"
            className="block mb-2.5 text-sm font-medium text-heading"
          ></label>
          <textarea
            id="leaveReason"
            {...register("leaveReason", { required: false })}
            rows={4}
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full p-3.5 shadow-xs placeholder:text-body"
            placeholder="Write your reasons here..."
          ></textarea>
        </div>

        <button
          type="submit"
          className="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none bg-blue-500 rounded-2xl hover:bg-blue-800 cursor-pointer"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default UpdateLeaveDetail;
