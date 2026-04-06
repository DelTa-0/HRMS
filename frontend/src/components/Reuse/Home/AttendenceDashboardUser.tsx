// import { useEffect, useState } from "react";
// import { useNavigate, useParams, useSearchParams } from "react-router-dom";
// import http from "../../api/http";
// import type { IAttendence } from "../Attendence/Attendence";
// import type { FieldValues } from "react-hook-form";
// import DownloadCSV from "../../components/Utils/DownloadCSV";
// import DownloadJSON from "../../components/Utils/DownloadJSON";
// import Button from "../../components/UI/BackButton";

// function AttendenceDashboardUser() {
// const [searchParams] = useSearchParams();
// const {userId}=useParams()
// const [startDate,setStartDate]=useState();
// const navigate=useNavigate()

//   const [userData, setUserData] = useState<IAttendence[]>([]);
//   const onSubmitStartDate = (data: FieldValues) => {
//       if (data.target.value) {
//         setStartDate(data.target.value)
//         searchParams.set("start",data.target.value)
//       }
//     };
//     const onSubmitEndDate = (data: FieldValues) => {
//       if (data.target.value) {
//         searchParams.set("end",data.target.value)
//         navigate(`/attendence/report/${userId}?start=${startDate}&end=${data.target.value}`)
//       }
//     };
//     useEffect(() => {
//     const start_date = searchParams.get("start");
//     const end_date=searchParams.get("end");
//     const fetchUsers = async () => {
//       const res = await http.get(
//         `/attendence/report/${userId}?start=${start_date}&end=${end_date}`
//       );
//       setUserData(res.data.data);
//     };
//     if (start_date&&end_date) {
//       fetchUsers();
//     }
//   }, [searchParams]);
//   return (
//     <>
//     <div className="flex justify-center justify-items-center w-full bg-gray-700 text-white pt-25">
// <div className=" mx-auto overflow-x-hidden ml-21 bg-gray-800 text-amber-50 p-6 border border-default rounded-base shadow-xs h-screen">
//     <h5 className="mb-3 text-2xl tracking-tight font-semibold text-heading">Attendence Dashboard</h5>
//     <Button btnName="back" />
//     <div className="items-center justify-center space-y-4 sm:flex sm:space-y-0 sm:space-x-4 rtl:space-x-reverse">
//         <button title="Save" className="cursor-pointer flex items-center fill-lime-400 bg-lime-950 hover:bg-lime-900 active:border active:border-lime-400 rounded-md duration-100 p-2">
//   <svg viewBox="0 -0.5 25 25" height="20px" width="20px" xmlns="http://www.w3.org/2000/svg">
//     <path stroke-linejoin="round" stroke-linecap="round" stroke-width="1.5" d="M18.507 19.853V6.034C18.5116 5.49905 18.3034 4.98422 17.9283 4.60277C17.5532 4.22131 17.042 4.00449 16.507 4H8.50705C7.9721 4.00449 7.46085 4.22131 7.08577 4.60277C6.7107 4.98422 6.50252 5.49905 6.50705 6.034V19.853C6.45951 20.252 6.65541 20.6407 7.00441 20.8399C7.35342 21.039 7.78773 21.0099 8.10705 20.766L11.907 17.485C12.2496 17.1758 12.7705 17.1758 13.113 17.485L16.9071 20.767C17.2265 21.0111 17.6611 21.0402 18.0102 20.8407C18.3593 20.6413 18.5551 20.2522 18.507 19.853Z" clip-rule="evenodd" fill-rule="evenodd"></path>
//   </svg>
//   <span className="text-sm text-lime-400 font-bold pr-1"><DownloadCSV data={userData} fileName="attendence" /></span>
// </button>
// <button title="Save" className="cursor-pointer flex items-center fill-lime-400 bg-lime-950 hover:bg-lime-900 active:border active:border-lime-400 rounded-md duration-100 p-2">
//   <svg viewBox="0 -0.5 25 25" height="20px" width="20px" xmlns="http://www.w3.org/2000/svg">
//     <path stroke-linejoin="round" stroke-linecap="round" stroke-width="1.5" d="M18.507 19.853V6.034C18.5116 5.49905 18.3034 4.98422 17.9283 4.60277C17.5532 4.22131 17.042 4.00449 16.507 4H8.50705C7.9721 4.00449 7.46085 4.22131 7.08577 4.60277C6.7107 4.98422 6.50252 5.49905 6.50705 6.034V19.853C6.45951 20.252 6.65541 20.6407 7.00441 20.8399C7.35342 21.039 7.78773 21.0099 8.10705 20.766L11.907 17.485C12.2496 17.1758 12.7705 17.1758 13.113 17.485L16.9071 20.767C17.2265 21.0111 17.6611 21.0402 18.0102 20.8407C18.3593 20.6413 18.5551 20.2522 18.507 19.853Z" clip-rule="evenodd" fill-rule="evenodd"></path>
//   </svg>
//   <span className="text-sm text-lime-400 font-bold pr-1">{userData.length > 0 && <DownloadJSON data={userData[0]} fileName="attendence-report" />}
// </span>

// </button>
//     </div>
//     <div id="date-range-picker" date-rangepicker className="flex items-center">
//   <div className="mb-5">
//             <label
//               htmlFor="attendence-date"
//               className="block mb-2.5 text-sm font-medium text-heading"
//             >
//               Start date
//             </label>
//             <input
//               type="Date"
//               id="attendence_date"
//               className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
//               required
//               onChange={onSubmitStartDate}
//             />
//           </div>
//   <span className="mx-4 text-body">to</span>
//   <div className="mb-5">
//             <label
//               htmlFor="attendence-date"
//               className="block mb-2.5 text-sm font-medium text-heading"
//             >
//               End date
//             </label>
//             <input
//               type="Date"
//               id="attendence_date"
//               className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
//               required
//               onChange={onSubmitEndDate}
//             />
//           </div>
// </div>
// <div className="mt-4 pl-4 flex justify-center overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
//     <table className="w-screen text-sm text-left rtl:text-right text-body">
//         <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-t border-default-medium">
//             <tr>
//                 <th scope="col" className="px-3 py-3 font-medium">
//                     User Id
//                 </th>
//                 <th scope="col" className="px-3 py-3 font-medium">
//                     Date
//                 </th>
//                 <th scope="col" className="px-6 py-3 font-medium">
//                     Name
//                 </th>
//                 <th scope="col" className="px-6 py-3 font-medium">
//                     Presence
//                 </th>
//                 <th scope="col" className="px-6 py-3 font-medium">
//                     Description
//                 </th>
//             </tr>
//         </thead>
//         <tbody>
//             {userData.map((user: IAttendence) => (
//             <tr className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium">
//                 <th scope="row" className="px-6 py-4 font-medium text-heading whitespace-nowrap">
//                     {user.userId}
//                 </th>
//                 <td className="px-6 py-4">
//                     {user.attendence_date?.toString()}
//                 </td>
//                 <td className="px-6 py-4">
//                     {user.user.firstName} {user.user.lastName}
//                 </td>
//                 <td className="px-6 py-4">
//                    {user.presence}
//                 </td>
//                 <td className="px-6 py-4">
//                    {user.description}
//                 </td>
//             </tr>
//             ))}
//         </tbody>
//     </table>
// </div>
// </div>
// </div>
// </>


//   )
// }


// export default AttendenceDashboardUser