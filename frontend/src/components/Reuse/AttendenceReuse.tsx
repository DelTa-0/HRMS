
// import { useEffect, useState } from 'react';
// import {  Link, useNavigate, useSearchParams } from 'react-router-dom';
// import http from '../../api/http';
// import { type FieldValues } from 'react-hook-form';
// import type { AxiosError } from 'axios';
// export type IUser={
//     id:number,
//     firstName:string,
//     lastName:string,
//     email:string,
//     role:string,
//     verified:boolean
// }
// export type IAttendence={
//     attendence_date:Date,
//     description:string,
//     presence:string,
//     presence_type:string,
//     user:IUser,
//     verified:boolean,
//     userId:number,
// }

// function Attendence() {
//     const [searchParams]=useSearchParams();
//     const [data,setData]=useState([])

//     const navigate=useNavigate();
//     const onSubmitDate=(data: FieldValues)=>{
//         if(data.target.value){
//       navigate(`/attendence?attendence_date=${data.target.value}`)
//         }
//     }

//     useEffect(()=>{
//         const attendence_date=searchParams.get('attendence_date');
        
//         const fetchUsers = async () => {
//             const res = await http.get(`/attendence/detail-date?attendence_date=${attendence_date}`)
//             setData(res.data.data)
//         }
//         if(attendence_date){
//         fetchUsers()
//         }
//     }, [searchParams])
//     const markEmployeePresent=async (userId:number)=>{
//         try{
//             const response=await http.post(`/attendence/mark-present/${userId}`);
//             navigate('/attendence')
//             if(!response){
//                 throw new Error("Attendence failed!")
//             }
//         }
//         catch(error){
//             console.log('Error deleting user',error)
//         }
//     }
//     const markEmployeeAbsent=async (userId:number)=>{
//         try{
//             const response=await http.post(`/attendence/mark-absent/${userId}`,data);
//             console.log(data,"attendence data")
//             navigate('/attendence')
//             if(!response){
//                 throw new Error("Attendence failed!")
//             }
//         }
//         catch(error){
//             console.log('Error deleting user',error)
//         }
//     }
//     const onSubmit=async(data: FieldValues)=>{
//   try{
//     const res=await http.post('/users',data,{withCredentials:true})
//     if(res.data.message){
//     setErrorMsg(res.data.message);
//     }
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
//     <div className="flex justify-center bg-gray-700 text-white h-full pt-25">
    
// <div className="w-full max-w-1/2 p-6 bg-neutral-primary-soft border border-default rounded-base shadow-xs text-white">
//     <div className="flex items-center justify-between mb-4">
//         <h5 className="text-xl font-semibold leading-none text-heading">All employee</h5>
//             <div className="mb-5">
//     <label htmlFor="attendence-date" className="block mb-2.5 text-sm font-medium text-heading">Attendence date</label>
//     <input type="Date" id="attendence_date" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"  required onChange={onSubmitDate}/>
//   </div>
//    </div>
//    <form className="max-w-sm mx-auto" onSubmit={handleSubmit(onSubmit)}>
//    <div className="flow-root">
//         <ul role="list" className="divide-y divide-default">
//             {data.map((user: IAttendence) => (
//                 <li key={user.userId} className="py-4 sm:py-4">
//                     <div className="flex items-center gap-2">
//                         <div className="shrink-0">
//                             <img className="w-8 h-8 rounded-full" src="data:image/png;base64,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" alt="Neil image"/>
//                         </div>
//                         <div className="flex-1 min-w-0 ms-2">
//                             <p className="font-medium text-heading truncate">
//                                 {user.user.firstName} 
//                             </p>
//                             <p className="text-sm text-body truncate">
//                                 {user.user.email}
//                             </p>
//                             <p className="text-sm text-body truncate">
//                                 {user.presence||""}
//                             </p>
//                             <p className="items-center font-medium text-heading">
//                             {(user.user.role).split('_')[0]} {(user.user.role).split('_')[1]}
//                         </p>
//                         </div>
                        
// <div className="flex items-center ps-4 border border-default bg-neutral-primary-soft rounded-base">
//     <input id="bordered-radio-1" type="radio" value="" name="bordered-radio" className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none"/>
//     <label htmlFor="bordered-radio-1" className="w-full py-4 select-none ms-2 text-sm font-medium text-heading">Default radio</label>
// </div>
// <div className="flex items-center ps-4 border border-default bg-neutral-primary-soft rounded-base">
//     <input checked id="bordered-radio-2" type="radio" value="" name="bordered-radio" className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-primary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none"/>
//     <label htmlFor="bordered-radio-2" className="w-full py-4 select-none ms-2 text-sm font-medium text-heading">Checked state</label>
// </div>

//                         <div>
//                         <button onClick={()=>{markEmployeePresent(user.user.id)}} className="cursor-pointer rounded-3xl text-white bg-linear-to-br from-blue-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">
//                             Mark present
//                         </button>
//                         <button onClick={()=>markEmployeeAbsent(user.userId)} className="m-4 cursor-pointer rounded-3xl text-white bg-linear-to-br from-red-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">Absent</button>
//                         <Link to={`/attendence/update/${user.userId}`} className="m-4 cursor-pointer rounded-3xl text-white bg-linear-to-br from-green-300 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">
//                             Update attendence
//                         </Link>
//                         </div>
                        
//                     </div>
//                 </li>
//             ))}
//         </ul>
//    </div>
//    </form>
// </div>
// </div>
//   )
// }

// export default Attendence

// function setErrorMsg(message: any) {
//     throw new Error('Function not implemented.');
// }
