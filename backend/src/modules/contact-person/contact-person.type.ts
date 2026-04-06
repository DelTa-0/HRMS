export type IContactPerson={
    userId:Number,
    contactName:string,
    contactRelation:string,
    contactPhoneNumber:string
    additionalContactName:string,
    additionalContactRelation:string,
    additionalContactPhoneNumber:string
}

export type IContactPersonCreationAttributes = Omit<
  IContactPerson,
  "id" | "createdAt" | "updatedAt" | 'userId'
>;