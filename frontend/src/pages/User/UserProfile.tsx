import React from "react";
import {
  Card,
  CardBody,
  Typography,
  Button,
  Progress,
  Avatar,
  Breadcrumbs,
} from "@material-tailwind/react";
import {
  UserIcon,
  GlobeAltIcon,
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import http from "../../api/http";
import { Link, useNavigate, useParams } from "react-router-dom";
import type { IUser } from "./User";
import UserLeaveDetail from "./UserLeaveDetail";
import UserAttendenceDetail from "./UserAttendenceDetail";

function UserProfile() {
  const [data, setData] = useState<IUser>();
  const { userId } = useParams();
  const [btnLeaveDetail, setBtnLeaveDetail] = useState(false);
  const [btnAttendenceDetail, setBtnAttendenceDetail] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const res = await http.get(`/users/${userId}`);
        setData(res.data.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchUserData();
  }, []);
  const handleLeaveDetail = async () => {
    setBtnAttendenceDetail(false);
    setBtnLeaveDetail(!btnLeaveDetail);
  };

  const handleAttendenceDetail = async () => {
    setBtnLeaveDetail(false);
    setBtnAttendenceDetail(!btnAttendenceDetail);
  };
  const handleEdit = async () => {
    navigate(`/users/update-user/${userId}`);
  };
  console.log(btnAttendenceDetail, "btn attendence");
  console.log(btnLeaveDetail, "leave detail");
  return (
    <section className="bg-gray-100 min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between">
          <Breadcrumbs className="bg-white p-3 rounded mb-6">
            <Link to="/user" className="opacity-60">
              User
            </Link>
            <span>User Profile</span>
          </Breadcrumbs>
          <div>
            <Button onClick={handleEdit}>update</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-6">
            <Card>
              <CardBody className="text-center">
                <Avatar
                  src="https://www.w3schools.com/howto/img_avatar.png"
                  size="xxl"
                  className="mx-auto mb-4"
                />

                <Typography variant="h5">{data?.firstName}</Typography>
                <Typography className="text-gray-500">{data?.role}</Typography>
                <Typography className="text-gray-500 mb-4">
                  {data?.personalEmail}
                </Typography>

                <div className="flex justify-center gap-2">
                  <Button size="sm" onClick={handleLeaveDetail}>
                    Leave details
                  </Button>
                  <Button
                    size="sm"
                    variant="outlined"
                    onClick={handleAttendenceDetail}
                  >
                    Attendence detail
                  </Button>
                </div>
              </CardBody>
            </Card>
          </div>

          {/* RIGHT PANEL */}
          <div className="lg:col-span-2 space-y-6">
            {/* User Details */}
            <Card>
              <CardBody className="space-y-4">
                {[
                  ["Full Name", data?.firstName + " " + data?.lastName],
                  ["Email", data?.companyEmail],
                  ["Phone", data?.personalPhoneNumber],
                  ["Address", data?.permanentAddress],
                  ["Enroll Date", data?.enrollDate],
                ].map(([label, value], i) => (
                  <div key={i}>
                    <div className="flex justify-between">
                      <Typography className="font-semibold">{label}</Typography>
                      <Typography className="text-gray-600">{value}</Typography>
                    </div>
                    {i !== 4 && <hr className="my-3" />}
                  </div>
                ))}
              </CardBody>
            </Card>
          </div>
        </div>
        <Card className="mt-4">
          {btnLeaveDetail ? <UserLeaveDetail /> : <></>}
          {btnAttendenceDetail ? <UserAttendenceDetail /> : <></>}
        </Card>
      </div>
    </section>
  );
}

export default UserProfile;
