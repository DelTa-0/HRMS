import { useForm } from "react-hook-form";
import type { FieldValues } from "react-hook-form";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import http from "../../api/http";
import { useEffect, useState } from "react";
import type { IAttendence } from "./Attendence";
import Button from "../../components/UI/Button";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";

function UpdateAttendence() {
  const [searchParams] = useSearchParams();
  const { userId } = useParams();
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const [data, setData] = useState<IAttendence | undefined>();
  useEffect(() => {
    const fetchUsers = async () => {
      const res = await http.get(`attendence/detail-today/${userId}`);
      setData(res.data.data);
      console.log(res.data, "check");
    };
    fetchUsers();
  }, []);
  console.log(data, "checking here");
  const onSubmit = (data: FieldValues) => {
    http.put(`/attendence/update/${userId}`, data);
    toast.success("Attendence updated");
    navigate(-1);
  };
  const attendence_date = searchParams.get("attendence_date");
  return (
    <div className=" ">
      <form className="max-w-sm mx-auto" onSubmit={handleSubmit(onSubmit)}>
        <ToastContainer />
        <h2 className="text-black text-2xl">
          <b>Update attendence</b>
        </h2>
        <Button btnName="back" />
        <div className="mb-5 mt-5">
          <label
            htmlFor="presence"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Select Presence
          </label>
          <select
            id="presence"
            {...register("presence")}
            className="block w-full px-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body"
          >
            <option selected className="text-black">
              Choose a type
            </option>
            <option value="present" className="text-black">
              presenct
            </option>
            <option value="leave" className="text-black">
              leave
            </option>
            <option value="absent" className="text-black">
              absent
            </option>
          </select>
        </div>
        <div className="mb-5">
          <label
            htmlFor="presenceType"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Select Presence Type
          </label>
          <select
            id="presence-type"
            {...register("presenceType")}
            className="block w-full px-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body"
          >
            <option selected className="text-black">
              Choose a type
            </option>
            <option value="online" className="text-black">
              online
            </option>
            <option value="leave" className="text-black">
              leave
            </option>
            <option value="office" className="text-black">
              office
            </option>
          </select>
        </div>
        <div className="mb-5">
          <label
            htmlFor="attendenceDate"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Attendence date
          </label>
          <input
            type="Date"
            {...register("attendenceDate", { required: true })}
            id="attendence_date"
            defaultValue={attendence_date ?? ""}
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            required
          />
        </div>
        <div className="mb-5">
          <label
            htmlFor="description"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Description
          </label>
          <label
            htmlFor="description"
            className="block mb-2.5 text-sm font-medium text-heading"
          ></label>
          <textarea
            id="description"
            {...register("description", { required: false })}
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

export default UpdateAttendence;
