import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import http from "../../api/http";
import { useForm, type FieldValues } from "react-hook-form";
import type { AxiosError } from "axios";
import { toast, ToastContainer } from "react-toastify";
import Toaster from "../../components/Toaster";
import { Button } from "@material-tailwind/react";
import DatePicker from "react-datepicker";
export type IUser = {
  id: number;
  employeeId: string;
  firstName: string;
  lastName: string;
  companyEmail: string;
  role: string;
  verified: boolean;
  attendences: IAttendence[];
};
export type IAttendence = {
  attendenceDate: Date;
  description: string;
  presence: string;
  presenceType: string;
  user: IUser;
  userId: number;
  id: number;
};
const notify = () => toast("Successfully done.");

function Attendence() {
  const [searchParams] = useSearchParams();
  const [userData, setUserData] = useState<IUser[]>([]);
  const [tick, setTick] = useState(false);
  const [weekend, setWeekend] = useState(false);
  const { register, handleSubmit, setValue } = useForm();
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState("");
  const onSubmitDate = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (!value) return;

    const date = new Date(value);
    const day = date.getDay();

    if (day === 0 || day === 6) {
      setWeekend(true);
      toast.error("Attendance cannot be done for Saturday or Sunday!");
      return;
    }

    setWeekend(false);
    navigate(`/attendence?attendence_date=${value}`);
  };

  const handleMarkPresent = () => {
    userData.forEach((user: IUser) => {
      setValue(String(user.id), "present");
      setTick(true);
    });
  };
  const handleMarkAbsent = () => {
    userData.forEach((user: IUser) => {
      setValue(String(user.id), "absent");
      setTick(false);
    });
  };
  const handleMarkLeave = () => {
    userData.forEach((user: IUser) => {
      setValue(String(user.id), "leave");
      setTick(false);
    });
  };

  useEffect(() => {
    const attendence_date = searchParams.get("attendence_date");
    const fetchUsers = async () => {
      const res = await http.get(
        `/users/info?attendence_date=${attendence_date}`,
      );
      const users = res.data.data;
      setUserData(res.data.data);
      users.forEach((user: IUser) => {
        const presence = user.attendences?.[0]?.presence;
        if (presence) {
          setValue(String(user.id), presence);
        }
      });
    };
    if (attendence_date) {
      fetchUsers();
    }
  }, [searchParams, setValue]);
  const onSubmit = async (data: FieldValues) => {
    try {
      const details = Object.entries(data).map(([userId, presence]) => ({
        userId,
        presence,
      }));
      const attendence_date = searchParams.get("attendence_date");
      const payload = {
        details,
        presenceType: data.presenceType,
      };
      console.log(payload, "attenence");
      const res = await http.post(
        `/attendence/create-attendence?attendence_date=${attendence_date}`,
        payload,
        { withCredentials: true },
      );
      if (res.data.message) {
        setErrorMsg(res.data.message);
      }
      toast.success("Attendence done for day!");
      navigate(`/attendence?attendence_date=${attendence_date}`);
    } catch (error: unknown) {
      let message = "Error occured during attendence";
      const axiosError = error as AxiosError<{ message?: string }>;
      if (axiosError.response?.data?.message) {
        setErrorMsg(axiosError.response.data.message);
      } else if (error instanceof Error && error.message) {
        setErrorMsg(error.message);
        message = error.message;
      } else {
        setErrorMsg("An error occured during attendence");
      }
      toast.error(message);
    }
  };
  const attendence_date = searchParams.get("attendence_date");

  return (
    <div className="flex justify-center justify-items-center w-full bg-white-700 text-black pt-25">
      <div className="w-full p-6 bg-neutral-primary-soft border border-default rounded-base shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <h5 className="text-xl font-semibold leading-none text-heading">
            All Employee
          </h5>
          <div className="mb-5">
            <label
              htmlFor="attendence-date"
              className="block mb-2.5 text-sm font-medium text-heading"
            >
              Attendence date
            </label>
            <input
              type="Date"
              id="attendence_date"
              name="date"
              className={`${
                weekend == true
              }?bg-red :bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body`}
              required
              onChange={onSubmitDate}
            />
          </div>
        </div>
        <div className="flex justify-end">
          <span className="bold pr-6 pt-2">Select All</span>
          <div className="inline-flex items-center mr-14">
            <label className="flex items-center cursor-pointer relative">
              <input
                type="checkbox"
                onClick={handleMarkPresent}
                checked={tick}
                className="peer h-5 w-5 cursor-pointer transition-all"
                id="check"
              />
              <span className="absolute text-blue-400 opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"></span>
            </label>
          </div>
          <button className="px-4 py-2 rounded mr-6" onClick={handleMarkAbsent}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="red"
              className="bi bi-file-arrow-up"
              viewBox="0 0 16 16"
            >
              <path d="M8 11a.5.5 0 0 0 .5-.5V6.707l1.146 1.147a.5.5 0 0 0 .708-.708l-2-2a.5.5 0 0 0-.708 0l-2 2a.5.5 0 1 0 .708.708L7.5 6.707V10.5a.5.5 0 0 0 .5.5" />
              <path d="M4 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm0 1h8a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1" />
            </svg>
          </button>
          <button className="px-4 py-2 rounded mr-36" onClick={handleMarkLeave}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="gray"
              className="bi bi-file-arrow-up"
              viewBox="0 0 16 16"
            >
              <path d="M8 11a.5.5 0 0 0 .5-.5V6.707l1.146 1.147a.5.5 0 0 0 .708-.708l-2-2a.5.5 0 0 0-.708 0l-2 2a.5.5 0 1 0 .708.708L7.5 6.707V10.5a.5.5 0 0 0 .5.5" />
              <path d="M4 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm0 1h8a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1" />
            </svg>
          </button>
        </div>
        <form className="" onSubmit={handleSubmit(onSubmit)}>
          <div className="flow-root">
            <ul role="list" className="divide-y divide-default">
              {userData.map((user: IUser) => (
                <li key={user.id} className="py-4 sm:py-4">
                  <div className="flex items-center gap-2">
                    <div className="shrink-0">
                      <img
                        className="w-8 h-8 rounded-full"
                        src="data:image/png;base64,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"
                        alt="Neil image"
                      />
                    </div>
                    <div className="flex-1 min-w-0 ms-2">
                      <p className="font-medium text-heading truncate">
                        {user.firstName}
                      </p>
                      <p className="text-sm text-body truncate">
                        {user.companyEmail}
                      </p>
                      <p className="text-sm text-body truncate">
                        {user.attendences[0]?.presence || ""}
                      </p>
                      <p className="items-center font-medium text-heading">
                        {user.role.split("_")[0]} {user.role.split("_")[1]}
                      </p>
                    </div>

                    <ul className="items-center w-120 text-sm font-medium text-heading bg-neutral-primary-soft border border-default rounded-lg sm:flex">
                      <li className="w-full border-b border-default sm:border-b-0 sm:border-r">
                        <div className="flex items-center ps-3 px-3">
                          <input
                            id={`present-${user.id}`}
                            type="radio"
                            value={`present`}
                            {...register(`${user.id}`)}
                          />
                          <label
                            htmlFor={`present-${user.id}`}
                            className="w-full py-3 select-none ms-2 text-sm font-medium text-heading"
                          >
                            Present
                          </label>
                        </div>
                      </li>
                      <li className="w-full border-b border-default sm:border-b-0 sm:border-r">
                        <div className="flex items-center ps-3 px-3">
                          <input
                            id={`absent-${user.id}`}
                            type="radio"
                            value={`absent`}
                            {...register(`${user.id}`)}
                          />
                          <label
                            htmlFor={`absent-${user.id}`}
                            className="w-full py-3 select-none ms-2 text-sm font-medium text-heading"
                          >
                            Absent
                          </label>
                        </div>
                        {/* <div className="">
                          <select
                            id="presenceType"
                            {...register("presenceType")}
                            className="pl-2"
                          >
                            <option selected 
                            {...register(`${user.id}`)} className="text-black">
                              Choose a type
                            </option>
                            <option id={`online-${user.id}`}
                            value={`online`} className="text-black">
                              Work from home
                            </option>
                            <option 
                            id={`leave-${user.id}`}
                            value={`leave`}
                             className="text-black">
                              Leave
                            </option>
                            <option
                            id={`office-${user.id}`}
                            value={`office`}
                              className="text-black"
                              defaultChecked
                            >
                              Work from office
                            </option>
                          </select>
                        </div> */}
                      </li>
                      <li className="w-full">
                        <div className="flex items-center ps-3 px-3">
                          <input
                            id={`leave-${user.id}`}
                            type="radio"
                            value={`leave`}
                            {...register(`${user.id}`)}
                          />
                          <label
                            htmlFor={`leave-${user.id}`}
                            className="w-full py-3 select-none ms-2 text-sm font-medium text-heading"
                          >
                            Leave
                          </label>
                        </div>
                      </li>
                    </ul>
                    <Link
                      to={`/attendence/update/${user.id}?attendence_date=${attendence_date}`}
                      className="mr-8 pl-10"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="blue"
                        className="bi bi-box-arrow-up"
                        viewBox="0 0 16 16"
                      >
                        <path
                          fill-rule="evenodd"
                          d="M3.5 6a.5.5 0 0 0-.5.5v8a.5.5 0 0 0 .5.5h9a.5.5 0 0 0 .5-.5v-8a.5.5 0 0 0-.5-.5h-2a.5.5 0 0 1 0-1h2A1.5 1.5 0 0 1 14 6.5v8a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 14.5v-8A1.5 1.5 0 0 1 3.5 5h2a.5.5 0 0 1 0 1z"
                        />
                        <path
                          fill-rule="evenodd"
                          d="M7.646.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708L8.5 1.707V10.5a.5.5 0 0 1-1 0V1.707L5.354 3.854a.5.5 0 1 1-.708-.708z"
                        />
                      </svg>
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="mt-4 flex justify-end">
              <Button type="submit" color="blue">
                Submit
              </Button>

              <Toaster />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Attendence;
