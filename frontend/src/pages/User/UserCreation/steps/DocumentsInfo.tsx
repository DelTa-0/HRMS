import { Card, Typography } from "@material-tailwind/react";
import UploadFile from "../../../../components/Input/UploadFile";
function DocumentsInfo() {
  return (
    <Card color="transparent" shadow={true}>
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
    </Card>
  );
}

export default DocumentsInfo;
