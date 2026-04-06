import { useForm } from "react-hook-form";
import type { FieldValues } from "react-hook-form";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import http from "../../api/http";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import { Button, Checkbox, Dialog } from "@material-tailwind/react";
import React from "react";

function CreateEventType() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  console.log(data, "checking here");

  const onSubmit = async (data: FieldValues) => {
    try {
      console.log(data, "checking data");
      await http.post(`/event/add`, data);
      toast.success("Holiday type created Successfully");
      navigate(-1);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : String(error));
    }
  };
  return (
    <div className="flex justify-center w-full rounded-2xl border border-gray-300 bg-gray-300">
      <form className="" onSubmit={handleSubmit(onSubmit)}>
        <ToastContainer />
        <h2 className="text-black text-2xl mt-4">
          <b>Create Event type</b>
        </h2>
        <div>
          <label
            htmlFor="title"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Name
          </label>
          <input type="text" {...register("name")} />
        </div>
        <div>
          <label
            htmlFor="title"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Color
          </label>
          <input type="text" {...register("color")} />
        </div>
        <div>
          <Checkbox label="Can be deleted" {...register("canChange")} />
        </div>
        <Button type="submit" name="submit" color="blue" className="mb-2">
          Create
        </Button>
      </form>
    </div>
  );
}

export default CreateEventType;
