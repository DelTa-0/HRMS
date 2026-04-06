// import {useForm} from 'react-hook-form'
// import type { FieldValues } from "react-hook-form";
// import { useNavigate, useParams } from "react-router-dom";
// import { useEffect, useState } from 'react';
// import type { AxiosError } from 'axios';
// import http from '../../api/http';
// import type { IUser } from './User';
// import Button from '../../components/UI/BackButton';
// import {toast} from 'react-toastify';
// import { ToastContainer } from 'react-toastify';

// export type IPayload={
//   id:number,
//   email:string,
//   role:string
// }
// function UpdateUser() {
//     const {userId}=useParams();
//     const {register,handleSubmit}= useForm();
//     const navigate=useNavigate();
//     const [errorMsg,setErrorMsg]=useState("");
//     const [data,setData]=useState<IUser | undefined>()
//     useEffect(()=>{
//         const fetchUsers = async () => {
//             const res = await http.get(`users/${userId}/update`)
//             setData(res.data.data)
//             console.log(res.data,"check")
//         }
//         fetchUsers()
//     },[])
// const onSubmit=async(data: FieldValues)=>{
//   try{
//     const res=await http.put(`/users/${userId}`,data,{withCredentials:true})
//     if(res.data.message){
//     setErrorMsg(res.data.message);
//     }
//     toast.success("User updated!")
//     navigate('/users');
//   }catch(error:unknown){
//     const axiosError=error as AxiosError<{message?: string}>
//     if(axiosError.response?.data?.message){
//       setErrorMsg(axiosError.response.data.message)
//     }
//     else if(error instanceof Error && error.message){
//       setErrorMsg(error.message)
//     }
//     else{
//       setErrorMsg("An error occured during login")
//     }
//   }
    
// }
//   return (
//     <div className="bg-gray-700 text-white h-screen pt-25 ">
       
// <form className="max-w-sm mx-auto" onSubmit={handleSubmit(onSubmit)}>
//     <ToastContainer />
//      <h2 className="text-white text-2xl"><b>Update user</b></h2>
//      <div className="mb-5 mt-5">
//     <label htmlFor="first-name" className="block mb-2.5 text-sm font-medium text-heading">First Name</label>
//     <input type="text" id="firstName" {...register('firstName',{required:true})} name="firstName" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow placeholder:text-body" placeholder={data?.firstName}/>
//   </div>
//   <div className="mb-5 mt-5">
//     <label htmlFor="last-name" className="block mb-2.5 text-sm font-medium text-heading">Last Name</label>
//     <input type="text" id="lastName" {...register('lastName',{required:true})} name="lastName" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow placeholder:text-body" placeholder={data?.lastName}  />
//   </div>
//   <div className="mb-5 mt-5">
//     <label htmlFor="email-alternative" className="block mb-2.5 text-sm font-medium text-heading">Your email</label>
//     <input type="email" id="email" {...register('email',{required:true})} name="email" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow placeholder:text-body" placeholder={data?.email}  />
//   </div>
//   <div className="mb-5 mt-5">
//     <label htmlFor="email-alternative" className="block mb-2.5 text-sm font-medium text-heading">Password</label>
//     <input type="password" id="password" {...register('password',{required:true})} name="password" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow placeholder:text-body" placeholder="......."  />
//   </div>
// <form className="max-w-lg mx-auto">
//   <label className="block mb-2.5 text-sm font-medium text-heading" htmlFor="file_input">Upload file</label>
//   <input className="cursor-pointer bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full shadow-xs placeholder:text-body" id="file" {...register('file')} type="file"/>
// </form>

//   <button type="submit" className="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 mt-4 focus:outline-none bg-blue-500 rounded-2xl hover:bg-blue-800 cursor-pointer">Submit</button>
//   <Button btnName='back' />
//   {errorMsg && <p className='text-red-400 mt-3'>{errorMsg}</p>}
// </form>

// </div>
//   )
// }

// export default UpdateUser