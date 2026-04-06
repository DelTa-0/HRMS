import { Calendar, Badge, List, HStack } from "rsuite";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import http from "../../api/http";
import { toast } from "react-toastify";
import type { AxiosError } from "axios";
import { Button } from "@material-tailwind/react";
import { Typography } from "@material-tailwind/react";
import { ClockIcon } from "../../components/NotificationsMenu";
export type IAnnouncement = {
  id?: number;
  approverId: number;
  startDate: string;
  endDate: string;
  title: string;
  message: string;
};

function AnnouncementDashboard() {
  const [data, setData] = useState<IAnnouncement[]>([]);
  const navigate = useNavigate();
  function handleCreate() {
    navigate("/announcement/create");
  }
  useEffect(() => {
    const fetchAnnouncement = async () => {
      const res = await http.get("/announcement/all");
      setData(res.data.data);
    };
    fetchAnnouncement();
  }, []);
  const handleDelete = async (id: number) => {
    try {
      await http.delete(`/announcement/delete/${id}`);
      toast.success("Announcement deleted successfully");
      navigate(0);
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message?: string }>;
      if (axiosError.response?.data?.message) {
        toast.error(axiosError.response.data.message);
        console.log(axiosError.response.data.message);
      } else {
        toast.error("Failed to delete announcement");
      }
    }
  };
  return (
    <div>
      <div className=" mx-auto overflow-x-hidden ml-21 text-black p-6 border border-default rounded-base shadow-xs h-screen">
        <div className="flex justify-between">
          <h5 className="mb-3 text-2xl text-blue-400 tracking-tight font-semibold text-heading">
            Announcement Dashboard
          </h5>
          <div>
            <Button type="button" color="blue" onClick={handleCreate}>
              Create
            </Button>
          </div>
        </div>
        <div>
          {data.map((item) => (
            <List.Item
              key={item.id}
              index={item.id}
              className="border outline-2 p-3 mt-2 rounded-sm"
            >
              <div className="flex justify-between">
                <div>
                  <b>Title</b>
                  <div>{item.title}</div>
                  <b>Descrption</b>
                  <div>{item.message}</div>
                  <Typography className="flex items-center gap-1 text-sm font-medium text-blue-gray-500">
                    <ClockIcon />
                    {item.startDate.toString().split("T")[0]} to{" "}
                    {item.endDate.toString().split("T")[0]}
                  </Typography>
                </div>
                <div></div>
                <div>
                  <Button color="red" onClick={() => handleDelete(item.id)}>
                    delete
                  </Button>
                </div>
              </div>
            </List.Item>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AnnouncementDashboard;
