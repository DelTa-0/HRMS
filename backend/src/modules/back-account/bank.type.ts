export type IBankDetail={
    userId:Number,
    bankName:string,
    accountNumber:string
    branchName:string
}
export type IBankDetailCreationAttributes = Omit<
  IBankDetail,
  "id" | "createdAt" | "updatedAt" | 'userId'
>;