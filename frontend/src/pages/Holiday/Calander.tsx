import React, { useEffect, useState } from "react";
import { Calendar, Badge, List, HStack, Button } from "rsuite";
import http from "../../api/http";
import type { IEventType } from "./CreateHoliday";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
import type { AxiosError } from "axios";

function getTodoList(date: Date) {
  const [data, setData] = useState<IHoliday[]>([]);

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
  if (!date) {
    return [];
  }
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const year = date.getFullYear();

  return data.filter(
    (item) => item.day === day && item.month === month && item.year === year,
  );
}

function renderCell(date: Date) {
  const list = getTodoList(date);
  if (list.length) {
    return <Badge className="calendar-todo-item-badge" />;
  }

  return null;
}
export interface IHoliday {
  id: number;
  holidayDate: string;
  description: string;
  title: string;
  year: number;
  month: number;
  day: number;
  eventType: IEventType;
}
const Calander = () => {
  const [selectedDate, setSelectedDate] = React.useState(null);
  const handleSelect = (date) => {
    setSelectedDate(date);
  };

  return (
    <>
      <h3 className="text-blue-500 flex justify-center">Calander</h3>
      <HStack spacing={10} alignItems="flex-start" wrap>
        <Calendar
          compact
          renderCell={renderCell}
          onSelect={handleSelect}
          w={screen}
          height={360}
          bordered
        />
        <TodoList date={selectedDate} />
      </HStack>
    </>
  );
};

const TodoList = ({ date }: { date: Date }) => {
  const list = getTodoList(date);
  const navigate = useNavigate();

  if (!list.length) {
    return null;
  }
  const handleDelete = async (id: number) => {
    try {
      await http.delete(`/holiday/delete/${id}`);
      toast.success("Holiday deleted successfully");
      navigate(0);
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message?: string }>;
      if (axiosError.response?.data?.message) {
        toast.error(axiosError.response.data.message);
        console.log(axiosError.response.data.message);
      } else {
        toast.error("Failed to delete holiday");
      }
    }
  };
  console.log(list, "checking list of holidays");

  return (
    <List style={{ flex: 1 }} bordered>
      <ToastContainer />
      {list.map((item) => (
        <List.Item
          key={item.id}
          index={item.day}
          color="white"
          backgroundColor={
            item.eventType.color ? `${item.eventType.color}` : `#7393B3`
          }
        >
          <div className="flex justify-between">
            <div>
          <b>Title</b>
          <div>{item.title}</div>
          <b>Descrption</b>
          <div>{item.description}</div>
          </div>
          <div>
          {item.eventType.canChange === true && (
            <Button onClick={()=>handleDelete(item.id)}>delete</Button>
          )}
          </div>
          </div>
        </List.Item>
      ))}
    </List>
  );
};

export default Calander;
