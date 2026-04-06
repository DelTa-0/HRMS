import { Card, Typography } from "@material-tailwind/react";
import InputField from "../../../../components/Input/InputField";
import PhoneField from "../../../../components/Input/PhoneField";
import DateField from "../../../../components/Input/DateField";
import SelectField from "../../../../components/Input/SelectField";

function PersonalInfo() {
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
    </Card>
  );
}

export default PersonalInfo;
