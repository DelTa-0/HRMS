import React, { useEffect, useState } from "react";
import {
  Input,
  Popover,
  PopoverHandler,
  PopoverContent,
  Dialog,
  Button,
} from "@material-tailwind/react";
import { Badge, Calendar } from "rsuite";
import CreateHoliday from "./CreateHoliday";
import { useNavigate } from "react-router-dom";
import CreateEventType from "./CreateEventType";
import { ToastContainer } from "react-toastify";
import http from "../../api/http";
import type { IHoliday } from "./Calander";
import Toaster from "../../components/Toaster";

function HolidayCalander() {
  const [date, setDate] = React.useState<Date>();
  const [data, setData] = useState<IHoliday[]>([]);
  console.log(date, "checking date");
  const [open, setOpen] = React.useState(false);
  const [openEvent, setOpenEvent] = React.useState(false);
  const navigate = useNavigate();
  const handleOpen = () => setOpen((cur) => !cur);
  const handleOpenEvent = () => setOpenEvent((cur) => !cur);
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await http.get("/holiday/get-holiday");
        setData(response.data.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchEvents();
  }, []);
  function renderCell(date: Date) {
    const hasEvent = data.some((event) => {
      const eventDate = new Date(event.holidayDate);
      return eventDate.toDateString() === date.toDateString();
    });

    if (hasEvent) {
      return <Badge className="calendar-todo-item-badge" color="blue" />;
    }

    return null;
  }

  return (
    <>
      <div className="flex justify-between">
        <h2 className="text-blue-400">Add Holiday</h2>
        <Button onClick={handleOpenEvent}>add event type</Button>
      </div>
      <Calendar
        bordered
        renderCell={renderCell}
        onSelect={(data) => {
          setDate(data), handleOpen();
        }}
      />
      <Dialog
        size="xs"
        open={open}
        handler={handleOpen}
        className="bg-transparent shadow-none"
      >
        {date && <CreateHoliday date={date} />}
      </Dialog>
      <Dialog
        size="xs"
        open={openEvent}
        handler={handleOpenEvent}
        className="bg-transparent shadow-none"
      >
        <CreateEventType />
      </Dialog>
      <Toaster />
    </>
  );
}

export default HolidayCalander;
