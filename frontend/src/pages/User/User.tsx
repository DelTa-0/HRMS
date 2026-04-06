import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import http from "../../api/http";
import { toast, ToastContainer } from "react-toastify";
import Toaster from "../../components/Toaster";
import { Button } from "@material-tailwind/react";
export type IUser = {
  id: number;
  firstName: string;
  lastName: string;
  password: string;
  personalEmail: string;
  companyEmail: string;
  permanentAddress: string;
  temporaryAddress: string;
  enrollDate: string;
  countryCode: string;
  personalPhoneNumber: string;
  dateOfBirth: string;
  citizenshipNumber: string;
  nationalId: string;
  workType: string;
  universityName?: string | null;
  collegeName?: string | null;
  courseName?: string | null;
  courseCompletionYear?: string | null;
  bankName: string;
  accountNumber: string;
  branchName: string;
  contactName: string;
  contactPhoneNumber: string;
  contactRelation: string;
  additionalContactName?: string | null;
  additionalContactPhoneNumber?: string | null;
  additionalContactRelation?: string | null;
  citizenshipImage: File | null;
  nationalIdImage: File | null;
  transcriptImage: File | null;
  role: string;
};

function User() {
  const [data, setData] = useState<IUser[]>([]);
  const [search, setSearch] = useState("");
  const [filteredData, setFilteredData] = useState<IUser[]>([]);
  const navigate = useNavigate();
  useEffect(() => {
    const fetchUsers = async () => {
      const res = await http.get("/users");
      setData(res.data.data);
      setFilteredData(res.data.data);
    };
    fetchUsers();
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toLowerCase();
    setSearch(value);

    if (!value) {
      setFilteredData(data);
      return;
    }

    const tempData = data.filter(
      (user) =>
        user.firstName.toLowerCase().includes(value) ||
        user.lastName.toLowerCase().includes(value) ||
        user.companyEmail.toLowerCase().includes(value),
    );

    setFilteredData(tempData);
  };

  const handleUserProfile = async (userId: number) => {
    navigate(`/user/profile/${userId}`);
  };
  const handleDeleteUser = async (userId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await http.delete(`/users/${userId}`);
      toast.success("User deleted successfully!");
      setData((prev) => prev.filter((user) => user.id !== userId));
      setFilteredData((prev) => prev.filter((user) => user.id !== userId));
    } catch (error) {
      console.log("Error deleting user", error);
    }
  };

  return (
    <div className="">
      <div className="w-full p-6 bg-neutral-primary-soft border border-default rounded-base shadow-x">
        <div className="flex items-center justify-between mb-4">
          <h5 className="text-xl font-semibold leading-none text-heading">
            All employee
          </h5>
          <input
            onChange={handleSearch}
            type="text"
            placeholder="Search"
            className="hidden md:block px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring focus:border-black-300 transition-all duration-300"
          />
          <Link
            to="/user/create"
            className="font-medium text-fg-brand hover:underline"
          >
            <Button type="button" color="blue">
              Create
            </Button>
          </Link>
        </div>
        <ToastContainer />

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
                  Role
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((user: IUser) => (
                <tr
                  className="bg-neutral-primary-soft border-b  border-default cursor-pointer hover:bg-blue-50"
                  onClick={() => handleUserProfile(user.id)}
                >
                  <th
                    scope="row"
                    className="px-6 py-4 font-medium text-heading whitespace-nowrap"
                  >
                    {user.firstName}
                  </th>
                  <td className="px-6 py-4">{user.companyEmail}</td>
                  <td className="px-6 py-4">
                    {user.role.split("_")[0]} {user.role.split("_")[1]}
                  </td>
                  <td className="px-6 py-4">
                    <button
                      type="button"
                      onClick={(e) => handleDeleteUser(user.id, e)}
                      className="cursor-pointer ml-4"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="red"
                        className="bi bi-trash"
                        viewBox="0 0 16 16"
                      >
                        <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" />
                        <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z" />
                      </svg>
                    </button>
                    <Toaster />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default User;
