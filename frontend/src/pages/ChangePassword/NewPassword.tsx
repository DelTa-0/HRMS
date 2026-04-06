import { useForm } from "react-hook-form";
import type { FieldValues } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import http from "../../api/http";
import { useState } from "react";
import type { AxiosError } from "axios";
import { Bounce, toast } from "react-toastify";
import { ToastContainer } from "react-toastify";

function NewPassword() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState("");

  const notify = () => {
    if (errorMsg) {
      toast.error(`${errorMsg}`);
    }
  };

  const onSubmit = async (data: FieldValues) => {
    try {
      const companyEmail = localStorage.getItem("companyEmail");
      const res = await http.post(
        "/users/change-password/new-password",
        { data, companyEmail },
        {
          withCredentials: true,
        },
      );
      if (res.data.message) {
        setErrorMsg(res.data.message);
      }
      toast.success("Password changed successfully");
      localStorage.removeItem("companyEmail");
      navigate("/");
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message?: string }>;
      if (axiosError.response?.data?.message) {
        setErrorMsg(axiosError.response.data.message);
      } else if (error instanceof Error && error.message) {
        setErrorMsg(error.message);
      } else {
        setErrorMsg("An error occured during login");
      }
    }
  };
  return (
    <section className="bg-gray-50 dark:bg-gray-900">
      <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
        <a
          href="#"
          className="flex items-center mb-6 text-3xl font-semibold text-blue-900 dark:text-white"
        >
          Kotuko
        </a>
        <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
          <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
            <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
              Enter new password
            </h1>
            <form
              className="space-y-4 md:space-y-6"
              onSubmit={handleSubmit(onSubmit)}
            >
              <div>
                <label
                  htmlFor="password"
                  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                >
                  New Password
                </label>
                <input
                  type="password"
                  {...register("oldPassword")}
                  id="password"
                  placeholder="••••••••"
                  className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="password"
                  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                >
                  Confirm Password
                </label>
                <input
                  type="password"
                  {...register("newPassword")}
                  id="password"
                  placeholder="••••••••"
                  className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  required
                />
              </div>
              <button
                type="submit"
                onClick={notify}
                className="w-full text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
              >
                Submit
                <ToastContainer />
              </button>
              <p className="text-xs text-slate-400 mt-4">
                Want to login?{" "}
                <Link to={"/"} className="font-bold cursor-pointer">
                  Login
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NewPassword;
