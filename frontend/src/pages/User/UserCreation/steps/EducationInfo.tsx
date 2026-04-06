import { Card, Typography } from "@material-tailwind/react";
import InputField from '../../../../components/Input/InputField';
import DateField from '../../../../components/Input/DateField';

function EducationInfo() {

  return (
    <Card color="transparent" shadow={true}>
      <div className="flex justify-between m-3">
        <Typography variant="h4" color="blue-gray">
          Education Details
        </Typography>
      </div>
      <div className="m-3 mt-8 mb-2">
        <div className="container grid grid-cols-2  gap-x-[200px] gap-y-[25px]">
          <InputField name='universityName' label='University Name' type='text'/>
          <InputField name='collegeName' label='College Name' type='text'/>
          <InputField name='courseName' label='Course' type='text'/>
          <InputField name="courseCompletionYear" label="Completion Year" type="text"/>
        </div>
      </div>
    </Card>
  );
}

export default EducationInfo