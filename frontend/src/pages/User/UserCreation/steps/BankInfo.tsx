import { Card, Typography } from "@material-tailwind/react";
import InputField from "../../../../components/Input/InputField";
function BankInfo() {
  return (
    <Card color="transparent" shadow={true}>
      <div className="flex justify-between m-3">
        <Typography variant="h4" color="blue-gray">
          Bank Details
        </Typography>
      </div>
      <div className="m-3 mt-8 mb-2 ">
        <div className="container grid grid-cols-2  gap-x-[200px] gap-y-[25px]">
          <InputField label="Bank Name" name="bankName" type="text" />
          <InputField name="accountNumber" label="Account Number" type="text" />
          <InputField label="Branch" name="branchName" type="text" />
        </div>
      </div>
    </Card>
  );
}

export default BankInfo;
