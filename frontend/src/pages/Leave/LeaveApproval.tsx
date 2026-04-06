import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import http from "../../api/http";
import { toast } from "react-toastify";
import Toaster from "../../components/Toaster";
import type { IUser } from "../Attendence/Attendence";
import { Button } from "@material-tailwind/react";
import { Pagination } from "../../components/UI/Pagination";
export type ILeaveDetail = {
  userId: number;
  approverId: number;
  startDate: string;
  endDate: string;
  leaveReason: string;
  leaveStatus: string;
  leaveBalance: number;
  user: IUser;
};

function LeaveApproval() {
  const [searchParams] = useSearchParams();
  const [data, setData] = useState([]);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const navigate = useNavigate();
  const handlePageNumber = (data: number) => {
    setCurrentPage(data);
  };
  console.log(currentPage,"check page")

  useEffect(() => {
    const fetchTotalItemCount = async () => {
      const res = await http.get("/leave-detail/count");
      setTotalItems(res.data.leaveDetailCount);
    };
    fetchTotalItemCount();
  }, []);
  const numOfPages = Math.ceil(totalItems / itemsPerPage);
  const pages = [...Array(numOfPages).keys()];
  useEffect(() => {
    const fetchUsers = async () => {
      searchParams.set("page", currentPage.toString());
      searchParams.set("limit", itemsPerPage.toString());
      const pageNumber = searchParams.get("page");
      const items = searchParams.get("limit");
      const res = await http.get(
        `/leave-detail/info?page=${pageNumber}&limit=${items}`
      );
      setData(res.data.data);
      navigate(`/leave-approval?page=${pageNumber}&limit=${items}`);
      console.log(res, "here");
      console.log(res.data, "check");
    };
    fetchUsers();
  }, [searchParams,currentPage]);

  return (
    <div className="">
      <div className="w-full p-6 bg-neutral-primary-soft border border-default rounded-base shadow-x">
        <div className="flex items-center justify-between mb-4">
          <h5 className="text-xl font-semibold leading-none text-heading">
            All Leave Details
          </h5>
          <Link
            to="/leave-approval/create"
            className="font-medium text-fg-brand hover:underline"
          >
            <Button type="button" color="blue">
              Create
            </Button>
          </Link>
        </div>

        <div className="flex w-full overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
          <table className="w-full text-sm text-left rtl:text-right text-body">
            <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
              <tr>
                <th scope="col" className="px-6 py-3 font-medium">
                  First Name
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Email
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Start leave Date
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  End leave Date
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Leave Status
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((user: ILeaveDetail) => (
                <tr className="bg-neutral-primary-soft border-b  border-default">
                  <th
                    scope="row"
                    className="px-6 py-4 font-medium text-heading whitespace-nowrap"
                  >
                    {user.user.firstName}
                  </th>
                  <td className="px-6 py-4">{user.user.companyEmail}</td>
                  <td className="px-6 py-4">
                    {user.startDate.toString().split("T")[0]}
                  </td>
                  {(user.endDate && (
                    <td className="px-6 py-4">
                      {user.endDate.toString().split("T")[0]}
                    </td>
                  )) ||
                    "Not selected"}
                  <td className="px-6 py-4">{user.leaveStatus}</td>
                  <td className="px-6 py-4">
                    <Link
                      to={`/leave-approval/update/${user.userId}?start_date=${
                        user.startDate?.split("T")[0]
                      }${
                        user.endDate
                          ? `&end_date=${user.endDate.split("T")[0]}`
                          : ""
                      }`}
                      className="font-medium text-fg-brand hover:underline"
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
                    <Toaster />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex justify-center mt-3">
          <Pagination pages={pages} handlePageNumber={handlePageNumber} />
        </div>
      </div>
    </div>
  );
}

export default LeaveApproval;
