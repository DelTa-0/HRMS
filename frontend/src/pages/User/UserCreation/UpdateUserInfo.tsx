import { Card, Typography } from "@material-tailwind/react";
import PhoneField from "../../../components/Input/PhoneField";
import DateField from "../../../components/Input/DateField";
import SelectField from "../../../components/Input/SelectField";
import InputField from "../../../components/Input/InputField";
import UploadFile from "../../../components/Input/UploadFile";
import http from "../../../api/http";
import { toast } from "react-toastify";
import type { AxiosError } from "axios";
import { useNavigate, useParams } from "react-router-dom";
import type { IUser, User } from "./MultiStepForm";
import { useState } from "react";

function UpdateUserInfo() {
  const [userData, setUserData] = useState<IUser>();
  
    const navigate = useNavigate();
    const { userId } = useParams();
  const onSubmit = async (data: User) => {
    try {
      const formData = new FormData();

      Object.entries(data).forEach(([key, value]) => {
        if (value instanceof File) {
          formData.append(key, value);
        } else if (value !== null && value !== undefined) {
          formData.append(key, String(value));
        }
      });

      await http.put(`/users/${userId}`, formData, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("User updated successfully");
      navigate("/user");
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message?: string }>;
      toast.error(
        axiosError.response?.data?.message || "Failed to update user",
      );
    }
  };
  return (
    <Card color="transparent" shadow={true}>
      <div className="flex justify-between m-3">
        <Typography variant="h4" color="blue-gray">
          Personal Details
        </Typography>
      </div>
      <div className="m-3 mt-8 mb-2 ">
        <div className="container grid grid-cols-2  gap-x-[200px] gap-y-[25px]">
          <InputField
            name="firstName"
            label="First Name"
            placeholder="Enter first name"
            type="text"
            required={true}
          />
          <InputField
            name="lastName"
            type="text"
            label="Last Name"
            placeholder="Enter last name"
            required={true}
          />
          <InputField
            name="personalEmail"
            label="Personal Email"
            type="email"
            required={true}
          />
          <InputField
            name="companyEmail"
            type="email"
            label="Company Email"
            required={true}
          />
          <InputField
            name="password"
            type="password"
            placeholder="....."
            label="Password"
            required={true}
          />
          <InputField
            name="permanentAddress"
            type="text"
            label="Permanent Address"
            required={true}
          />
          <InputField
            name="temporaryAddress"
            type="text"
            label="Temporary Address"
            required={true}
          />
          <InputField
            name="countryCode"
            label="Country Code"
            type="text"
            required={true}
          />
          <PhoneField
            name="personalPhoneNumber"
            countryCodeFieldName="countryCode"
            required={true}
          />
          <DateField name="dateOfBirth" label="Date of birth" required={true} />
          <InputField
            name="citizenshipNumber"
            label="Citizenship Number"
            type="text"
            required={true}
          />
          <InputField
            name="nationalId"
            label="National Id"
            type="text"
            required={true}
          />
          <SelectField
            name="workType"
            placeholder="Select work type"
            options={[
              { label: "Onsite", value: "ONSITE" },
              { label: "Hybrid", value: "HYBRID" },
              { label: "Remote", value: "REMOTE" },
            ]}
            width="100%"
            required={true}
          />
          <SelectField
            name="role"
            placeholder="Select role"
            options={[
              { label: "HR", value: "hr" },
              { label: "EMPLOYEE", value: "user" },
            ]}
            width="100%"
            required={true}
          />
          <SelectField
            name="status"
            placeholder="Select status"
            options={[
              { label: "ACTIVE", value: "active" },
              { label: "INACTIVE", value: "inactive" },
            ]}
            width="100%"
            required={true}
          />
          <DateField
            name="enrollDate"
            label="Enter enroll date"
            required={true}
          />
          <InputField
            name="leaveBalance"
            type="number"
            label="Leave balance"
            required={true}
          />
        </div>
      </div>
      <div className="flex justify-between m-3">
        <Typography variant="h4" color="blue-gray">
          Documents Details
        </Typography>
      </div>
      <div className="m-3 mt-8 mb-2">
        <div className="container grid grid-cols-2  gap-x-[200px] gap-y-[25px]">
          <UploadFile name="citizenshipImage" label="Citizenship" />
          <UploadFile name="nationalIdImage" label="National Id" />
          <UploadFile name="transcriptImage" label="Transcript" />
        </div>
      </div>
      <div className="flex justify-between m-3">
        <Typography variant="h4" color="blue-gray">
          Education Details
        </Typography>
      </div>
      <div className="m-3 mt-8 mb-2">
        <div className="container grid grid-cols-2  gap-x-[200px] gap-y-[25px]">
          <InputField
            name="universityName"
            label="University Name"
            type="text"
          />
          <InputField name="collegeName" label="College Name" type="text" />
          <InputField name="courseName" label="Course" type="text" />
          <InputField
            name="courseCompletionYear"
            label="Completion Year"
            type="text"
          />
        </div>
      </div>
      <div className="m-3 mt-8 mb-2">
        <div className="container grid grid-cols-2  gap-x-[200px] gap-y-[25px]">
          <InputField label="Full Name" name="contactName" type="text" />
          <PhoneField
            name="contactPhoneNumber"
            countryCodeFieldName="contact1CountryCode"
          />
          <InputField label="Relationship" name="contactRelation" type="text" />
        </div>
        <Typography
          variant="h5"
          color="blue-gray"
          className="w-full whitespace-nowrap mt-5"
        >
          Additional Person Info
        </Typography>
        <div className="container grid grid-cols-2  gap-x-[200px] gap-y-[25px]">
          <InputField
            label="Full Name"
            name="additionalContactName"
            type="text"
          />
          <PhoneField
            name="additionalContactPhoneNumber"
            countryCodeFieldName="countryCode"
          />
          <InputField
            label="Relationship"
            name="additionalContactRelation"
            type="text"
          />
        </div>
      </div>
    </Card>
  );
}

export default UpdateUserInfo;
