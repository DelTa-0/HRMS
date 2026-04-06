import * as z from "zod";

export const userRegisterSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  companyEmail: z.email(),
  password: z
    .string()
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/, {
      message: "must have one upper case one lowercase and number",
    })
    .min(8, { message: "password must be atleast 8 characters long" })
    .max(50, { message: "password size must not exceed 50" }),
  permanentAddress: z.string(),
  temporaryAddress: z.string(),
  countryCode: z.string(),
  // phoneNo: z.string().optional().min(9,{message:
  //   "Phone number should be of 10 digits"
  // }),
  enrollDate: z.string().optional(),
  personalEmail: z.string(),
  dateOfBirth: z.string(),
  citizenshipNumber: z.string(),
  nationalId: z.string(),
  workType: z.string(),
  courseCompletionYear: z.string(),
  universityName: z.string(),
  collegeName: z.string(),
  courseName: z.string(),
});

export const userLoginSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
});
