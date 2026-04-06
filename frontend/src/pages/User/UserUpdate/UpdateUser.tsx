import React, { useEffect, useMemo, useState } from "react";
import { Stepper, Step, Button, Typography } from "@material-tailwind/react";
import {
  CogIcon,
  UserIcon,
  BuildingLibraryIcon,
  PhoneIcon,
  DocumentChartBarIcon,
} from "@heroicons/react/24/outline";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

import PersonalInfo from "../UserCreation/steps/PersonalInfo";
import DocumentsInfo from "../UserCreation/steps/DocumentsInfo";
import EducationInfo from "../UserCreation/steps/EducationInfo";
import BankInfo from "../UserCreation/steps/BankInfo";
import ContactPersonInfo from "../UserCreation/steps/ContactPersonInfo";
import { useNavigate, useParams } from "react-router-dom";
import type { AxiosError } from "axios";
import { toast } from "react-toastify";
import http from "../../../api/http";
import PersonalInfoUpdate from "./PersonalInfo";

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
  transcriptImage: File | null;
  role: string;
}

const UserSchema = yup.object({
  firstName: yup.string(),
  lastName: yup.string().trim(),
  personalEmail: yup.string().email("Invalid email").trim(),
  permanentAddress: yup.string().trim().max(25),
  temporaryAddress: yup.string().trim().max(25),
  countryCode: yup.string().max(5),
  personalPhoneNumber: yup.string().trim().max(15),
  dateOfBirth: yup.string().trim(),
  citizenshipNumber: yup.string().trim().max(20),
  nationalId: yup.string().trim().max(20),
  workType: yup.string().trim(),
  universityName: yup.string().nullable().optional(),
  collegeName: yup.string().nullable().optional(),
  courseName: yup.string().nullable().optional(),
  courseCompletionYear: yup.string().nullable().optional(),
  bankName: yup.string().trim(),
  accountNumber: yup.string().trim().max(20),
  branchName: yup.string().trim(),
  contactName: yup.string().trim(),
  contactPhoneNumber: yup.string().trim().max(15),
  contactRelation: yup.string().trim(),
  additionalContactName: yup.string().nullable().optional(),
  additionalContactPhoneNumber: yup.string().nullable().optional(),
  additionalContactRelation: yup.string().nullable().optional(),
  citizenshipImage: yup.mixed().nullable().optional(),
  nationalIdImage: yup.mixed().nullable().optional(),
  transcriptImage: yup.mixed().nullable().optional(),
});

export type User = yup.InferType<typeof UserSchema>;

const steps = [
  {
    icon: <UserIcon className="h-5 w-5" />,
    title: "Step 1",
    description: "Personal Detail",
  },
  {
    icon: <DocumentChartBarIcon className="h-5 w-5" />,
    title: "Step 2",
    description: "Documents Details",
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
  <PersonalInfoUpdate key={0} />,
  <DocumentsInfo key={1} />,
  <EducationInfo key={2} />,
  <BankInfo key={3} />,
  <ContactPersonInfo key={4} />,
];

const MultiStepForm: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [userData, setUserData] = useState<IUser>();

  const navigate = useNavigate();
  const { userId } = useParams();

  const stepFields = useMemo(
    () => [
      [
        "firstName",
        "lastName",
        "personalEmail",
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

  const methods = useForm<User>({
    mode: "all",
    resolver: yupResolver(UserSchema) as any,
  });

  const { handleSubmit, trigger, reset } = methods;

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const res = await http.get(`/users/${userId}`);
        setUserData(res.data.data);
      } catch (error) {
        console.log(error);
      }
    };

    if (userId) fetchUserData();
  }, [userId]);
  console.log(userData, "here check userData in updateuser");

  useEffect(() => {
    if (userData) {
      const bank = userData.bankAccounts?.[0];
      const contact = userData.contactPersons?.[0];

      reset({
        ...userData,
        bankName: bank?.bankName || "",
        accountNumber: bank?.accountNumber || "",
        branchName: bank?.branchName || "",
        contactName: contact?.contactName || "",
        contactPhoneNumber: contact?.contactPhoneNumber || "",
        contactRelation: contact?.contactRelation || "",
        additionalContactName: contact?.additionalContactName || "",
        additionalContactPhoneNumber:
          contact?.additionalContactPhoneNumber || "",
        additionalContactRelation: contact?.additionalContactRelation || "",
        citizenshipImage: null,
        nationalIdImage: null,
        transcriptImage: null,
      });
    }
  }, [userData, reset]);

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

  const handleNext = async () => {
    const fields = stepFields[activeStep];
    const ok = fields.length ? await trigger(fields as any) : await trigger();
    if (ok) setActiveStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const handlePrev = () => setActiveStep((s) => Math.max(s - 1, 0));

  const isFirst = activeStep === 0;
  const isLast = activeStep === steps.length - 1;

  return (
    <FormProvider {...methods}>
      <form className="px-24 py-4" onSubmit={handleSubmit(onSubmit)}>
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
