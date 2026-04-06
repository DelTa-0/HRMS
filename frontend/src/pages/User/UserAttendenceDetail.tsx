import { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import http from "../../api/http";
import type { IAttendence } from "../Attendence/Attendence";
import Button from "../../components/UI/Button";
import DateRange from "../../components/UI/DateRange";

function UserAttendenceDetail() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [userData, setUserData] = useState<IAttendence[]>([]);
  const [searchParams] = useSearchParams();
  useEffect(() => {
    const fetchUsers = async () => {
      const start_date = searchParams.get("start_date");
      const end_date = searchParams.get("end_date");
      const res = await http.get(
        `/attendence/report/${userId}?start=${start_date}&end=${end_date}`,
      );
      setUserData(res.data.data);
    };
    fetchUsers();
  }, [searchParams]);

  return (
    <>
      <div className="flex justify-center ">
        <div className=" mx-auto overflow-x-hidden ml-21 text-black p-6 border border-default rounded-base shadow-xs h-screen">
          <div className="flex justify-between">
            <h5 className="mb-3 text-2xl tracking-tight font-semibold text-heading">
              Attendence Detail
            </h5>
          </div>
          <div className="flex justify-center">
            <DateRange />
          </div>
          <div className="items-center justify-center space-y-4 sm:flex sm:space-y-0 sm:space-x-4 rtl:space-x-reverse"></div>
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
    </>
  );
}

export default UserAttendenceDetail;
