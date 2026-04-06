import { Card, Typography } from "@material-tailwind/react";
import InputField from "../../../../components/Input/InputField";
import PhoneField from "../../../../components/Input/PhoneField";

function ContactPersonInfo() {
  return (
    <Card color="transparent" shadow={true}>
      <div className="flex justify-between m-3">
        <Typography variant="h4" color="blue-gray">
          Contact Persons
        </Typography>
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

export default ContactPersonInfo;
