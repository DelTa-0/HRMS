import React, { useMemo, useState } from "react";
import { Stepper, Step, Button, Typography } from "@material-tailwind/react";
import {
  CogIcon,
  UserIcon,
  BuildingLibraryIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

import PersonalInfo from "./steps/PersonalInfo";
import DocumentsInfo from "./steps/DocumentsInfo";
import EducationInfo from "./steps/EducationInfo";
import BankInfo from "./steps/BankInfo";
import ContactPersonInfo from "./steps/ContactPersonInfo";
import { useNavigate } from "react-router-dom";
import type { AxiosError } from "axios";
import { toast, ToastContainer } from "react-toastify";
import http from "../../../api/http";

export interface IUser {
  firstName: string;
  lastName: string;
  password: string;
  personalEmail: string;
  companyEmail: string;
  permanentAddress: string;
  temporaryAddress: string;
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
  transriptImage: File | null;
  role: string;
}
const MAX_FILE_SIZE = 102400; //100KB

const validFileExtensions = {
  image: ["jpg", "gif", "png", "jpeg", "svg", "webp"],
};

interface ValidFileExtensions {
  image: string[];
}

type FileType = keyof ValidFileExtensions;

function isValidFileType(fileName: string, fileType: FileType): boolean {
  return !!(
    fileName &&
    validFileExtensions[fileType].indexOf(fileName.split(".").pop() || "") > -1
  );
}
const FILE_TYPES = ["image/jpeg", "image/png", "application/pdf"];

const validateImage = (value: any) => {
  const files = value as FileList | null;
  if (files && files.length > 0) {
    return FILE_TYPES.includes(files[0].type);
  }
  return false;
};

const UserSchema = yup.object({
  firstName: yup.string().trim().required("First name is required"),
  lastName: yup.string().trim().required("Last name is required"),
  password: yup.string().trim().required("Password is required").min(8),
  personalEmail: yup
    .string()
    .email("Invalid email")
    .trim()
    .required("Personal email is required"),
  companyEmail: yup
    .string()
    .email("Invalid email")
    .trim()
    .required("Company email is required"),
  permanentAddress: yup
    .string()
    .trim()
    .required("Permanent address is required")
    .max(25),
  temporaryAddress: yup
    .string()
    .trim()
    .required("Temporary address is required")
    .max(25),
  countryCode: yup.string().required("Country code is required").max(5),
  personalPhoneNumber: yup
    .string()
    .trim()
    .required("Phone number is required")
    .max(15, "Personal number should be atmost 15 digits"),
  dateOfBirth: yup.string().trim().required("Date of birth is required"),
  citizenshipNumber: yup
    .string()
    .trim()
    .required("Citizenship number is required")
    .max(20),
  nationalId: yup.string().trim().required("National ID is required").max(20),
  workType: yup.string().trim().required("Work type is required"),
  universityName: yup.string().trim().nullable().optional(),
  collegeName: yup.string().trim().nullable().optional(),
  courseName: yup.string().trim().nullable().optional(),
  courseCompletionYear: yup.string().trim().nullable().optional(),
  bankName: yup.string().trim().required("Bank name is required"),
  accountNumber: yup
    .string()
    .trim()
    .required("Account number is required")
    .max(20),
  branchName: yup.string().trim().required("Branch name is required"),
  contactName: yup.string().trim().required("Name is required"),
  contactPhoneNumber: yup
    .string()
    .trim()
    .required("Phone No is required")
    .max(15, "Contact number should be atmost 15 digits"),
  contactRelation: yup.string().trim().required("Relationship is required"),
  additionalContactName: yup.string().trim().nullable().optional(),
  additionalContactPhoneNumber: yup
    .string()
    .trim()
    .nullable()
    .optional()
    .max(20, "Contact number should be atmost 15 digits"),
  additionalContactRelation: yup.string().trim().nullable().optional(),
});
export type User = yup.InferType<typeof UserSchema>;

const steps = [
  {
    icon: <UserIcon className="h-5 w-5" />,
    title: "Step 1",
    description: "Personal Detail",
  },
  {
    icon: <CogIcon className="h-5 w-5" />,
    title: "Step 2",
    description: "Documents",
  },
  {
    icon: <BuildingLibraryIcon className="h-5 w-5" />,
    title: "Step 3",
    description: "Education Details",
  },
  {
    icon: <BuildingLibraryIcon className="h-5 w-5" />,
    title: "Step 4",
    description: "Bank Details",
  },
  {
    icon: <PhoneIcon className="h-5 w-5" />,
    title: "Step 5",
    description: "Contact Persons",
  },
];

const stepContents = [
  <PersonalInfo key={0} />,
  <DocumentsInfo key={1} />,
  <EducationInfo key={2} />,
  <BankInfo key={3} />,
  <ContactPersonInfo key={4} />,
];

const MultiStepForm: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");

  const stepFields = useMemo<ReadonlyArray<string[]>>(
    () => [
      [
        "firstName",
        "lastName",
        "personalEmail",
        "companyEmail",
        "password",
        "permanentAddress",
        "temporaryAddress",
        "countryCode",
        "personalPhoneNumber",
        "dateOfBirth",
        "citizenshipNumber",
        "nationalId",
        "workType",
      ],
      ["transcriptImage", "citizenshipImage", "nationalIdImage"],
      ["universityName", "collegeName", "courseName", "courseCompletionYear"],
      ["bankName", "accountNumber", "branchName"],
      [
        "contactName",
        "contactPhoneNumber",
        "contactRelation",
        "additionalContactName",
        "additionalContactPhoneNumber",
        "additionalContactRelation",
      ],
    ],
    [],
  );

  const navigate = useNavigate();

  const methods = useForm<User>({
    mode: "all",
    resolver: yupResolver(UserSchema) as any,
    defaultValues: {
      firstName: "",
      lastName: "",
      password: "",
      personalEmail: "",
      companyEmail: "",
      permanentAddress: "",
      temporaryAddress: "",
      countryCode: undefined,
      personalPhoneNumber: "",
      dateOfBirth: "",
      citizenshipNumber: "",
      nationalId: "",
      workType: "",
      universityName: "",
      collegeName: "",
      courseName: "",
      courseCompletionYear: "",
      bankName: "",
      accountNumber: "",
      branchName: "",
      contactName: "",
      contactPhoneNumber: "",
      contactRelation: "",
      additionalContactName: "",
      additionalContactPhoneNumber: "",
      additionalContactRelation: "",
      // citizenshipImage: undefined,
      // nationalIdImage: undefined,
      // transcriptImage: undefined,
    },
  });

  const { handleSubmit, trigger } = methods;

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

      const res = await http.post("/users", formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      toast.success("User created successfully");
      navigate("/user");
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message?: string }>;
      if (axiosError.response?.data?.message) {
        toast.error(axiosError.response.data.message);
        console.log(axiosError.response.data.message);
      } else {
        toast.error("Failed to create user");
      }
    }
  };

  const handleNext = async () => {
    console.log("handling next");
    const fields = stepFields[activeStep];
    console.log(fields, "all fields");
    const ok = fields.length ? await trigger(fields) : await trigger();
    console.log("Validation okey", ok);

    if (ok) setActiveStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const handlePrev = () => setActiveStep((s) => Math.max(s - 1, 0));

  const isFirst = activeStep === 0;
  const isLast = activeStep === steps.length - 1;

  return (
    <FormProvider {...methods}>
      <form
        className=" px-24 py-4"
        onSubmit={handleSubmit(onSubmit)}
        encType="multipart/form-data"
      >
        <ToastContainer/>
        <Stepper activeStep={activeStep}>
          {steps.map((step, idx) => (
            <Step key={idx} onClick={() => setActiveStep(idx)}>
              {step.icon}
              <div className="absolute bottom-[4.5rem] w-max text-center">
                <Typography
                  variant="h6"
                  color={activeStep === idx ? "blue" : "gray"}
                >
                  {step.title}
                </Typography>
                <Typography
                  color={activeStep === idx ? "blue-gray" : "gray"}
                  className="font-normal"
                >
                  {step.description}
                </Typography>
              </div>
            </Step>
          ))}
        </Stepper>

        <div className="mt-20">{stepContents[activeStep]}</div>

        <div className="mt-32 flex justify-between">
          <Button onClick={handlePrev} color="gray" disabled={isFirst}>
            Prev
          </Button>
          {!isLast && (
            <Button onClick={handleNext} color="blue">
              Next
            </Button>
          )}
          {isLast && (
            <Button type="submit" color="blue">
              Submit
            </Button>
          )}
        </div>
      </form>
    </FormProvider>
  );
};

export default MultiStepForm;
