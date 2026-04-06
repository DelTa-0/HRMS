import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import http from "../api/http";
import type { IAttendence } from "../pages/Attendence/Attendence";
import type { FieldValues } from "react-hook-form";
import Button from "../components/UI/Button";
import DateRange from "../components/UI/DateRange";
import { arrayBuffer } from "stream/consumers";
import { Pagination } from "../components/UI/Pagination";
import { NotificationsMenu } from "../components/NotificationsMenu";

function AttendenceDashboard() {
  const [searchParams] = useSearchParams();
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();

  const navigate = useNavigate();

  const [userData, setUserData] = useState<IAttendence[]>([]);
  const [fileData, setFileData] = useState();
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const handlePageNumber = (data: number) => {
    setCurrentPage(data);
  };
  useEffect(() => {
    const fetchTotalItemCount = async () => {
      const start_date = searchParams.get("start_date");
      const end_date = searchParams.get("end_date");
      const res = await http.get(
        `/attendence/report/count?start_date=${start_date}&end_date=${end_date}`
      );
      setTotalItems(res.data.count);
    };
    fetchTotalItemCount();
  }, [searchParams, startDate, endDate]);
  console.log(totalItems, "checking total items");
  const numOfPages = Math.ceil(totalItems / itemsPerPage);
  const pages = [...Array(numOfPages).keys()];
  useEffect(() => {
    searchParams.set("page", currentPage.toString());
    searchParams.set("limit", itemsPerPage.toString());
    const pageNumber = searchParams.get("page");
    const items = searchParams.get("limit");
    const start_date = searchParams.get("start_date");
    const end_date = searchParams.get("end_date");
    const fetchUsers = async () => {
      const res = await http.get(
        `/attendence/report?start_date=${start_date}&end_date=${end_date}&page=${pageNumber}&limit=${items}`
      );
      setUserData(res.data.data);
      navigate(
        `/attendence-dashboard?start_date=${start_date}&end_date=${end_date}&page=${pageNumber}&limit=${items}`
      );
    };
    if (start_date && end_date) {
      fetchUsers();
    }
  }, [searchParams, currentPage]);
  const handleFile = async () => {
    const start_date = searchParams.get("start_date");
    const end_date = searchParams.get("end_date");
    const res = await http.get(
      `/attendence/download/report?start_date=${start_date}&end_date=${end_date}`,
      { responseType: "blob" }
    );
    const blob = new Blob([res.data], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "attendence-report.pdf";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="flex justify-center ">
        <div className=" mx-auto overflow-x-hidden ml-21 text-black p-6 border border-default rounded-base shadow-xs h-screen">
          <div className="flex justify-between">
            <h5 className="mb-3 text-2xl text-blue-400 tracking-tight font-semibold text-heading">
              Attendence Dashboard
            </h5>
            <button
              onClick={handleFile}
              className="cursor-pointer flex items-center  bg-blue-500 text-white hover:bg-blue-900 active:border rounded-md duration-100 p-2"
            >
              Download as pdf
            </button>
          </div>
          <div className="items-center justify-center space-y-4 sm:flex sm:space-y-0 sm:space-x-4 rtl:space-x-reverse"></div>
          <div className="flex justify-center">
            <DateRange />
          </div>
          <div className="mt-4 pl-4 flex justify-center overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
            <table className="w-screen text-sm text-left rtl:text-right text-body">
              <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-t border-default-medium">
                <tr>
                  <th scope="col" className="px-3 py-3 font-medium">
                    User Id
                  </th>
                  <th scope="col" className="px-3 py-3 font-medium">
                    Date
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Name
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Presence
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Description
                  </th>
                </tr>
              </thead>
              <tbody>
                {userData.map((user: IAttendence) => (
                  <tr className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium">
                    <th
                      scope="row"
                      className="px-6 py-4 font-medium text-heading whitespace-nowrap"
                    >
                      {user.userId}
                    </th>
                    <td className="px-6 py-4">
                      {user.attendenceDate?.toString().split("T")[0]}
                    </td>
                    <td className="px-6 py-4">
                      {user.user.firstName} {user.user.lastName}
                    </td>
                    <td className="px-6 py-4">{user.presence}</td>
                    <td className="px-6 py-4">{user.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
      </div>
      <div className="w-[95%] overflow-auto">
        <Pagination pages={pages} handlePageNumber={handlePageNumber} />
      </div>
      
    </>
  );
}

export default AttendenceDashboard;
