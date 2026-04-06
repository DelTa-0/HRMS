import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import http from "../";
import type { IUser } from "../Attendence/Attendence";

function Home() {
const [data,setData]=useState([])
    useEffect(()=>{
        const fetchUsers = async () => {
            const res = await http.get('/users')
            setData(res.data.data)
            console.log(res,"here")
            console.log(res.data,"check")
        }
        fetchUsers()
    }, [])

  return (
    <>
    <div className="flex justify-cente w-full bg-gray-700 text-white pt-25">
<div className="w-full mx-auto overflow-x-hidden ml-21 bg-gray-800 text-amber-50 p-6 border border-default rounded-base shadow-xs h-screen">
    <h5 className="flex mb-3 text-2xl tracking-tight font-semibold text-heading">Attendence Dashboard</h5>
    <Link to={`/attendence/report/`} className="font-medium text-fg-brand hover:underline"><button type="button" className="cursor-pointer rounded-3xl text-white bg-linear-to-br from-blue-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">Get overall report</button>
</Link>
    <div className="items-center justify-center space-y-4 mt-5 sm:flex sm:space-y-0 sm:space-x-4 rtl:space-x-reverse">
        
  
<div className="flex w-full overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
    <table className="w-full text-sm text-left rtl:text-right text-body">
        <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
            <tr>
                <th scope="col" className="px-6 py-3 font-medium">
                    First Name
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                    Email
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                    Role
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                    Action
                </th>
            </tr>
        </thead>
        <tbody>
            {data.map((user:IUser)=>(
            <tr className="bg-neutral-primary-soft border-b  border-default">
                <th scope="row" className="px-6 py-4 font-medium text-heading whitespace-nowrap">
                    {user.firstName}
                </th>
                <td className="px-6 py-4">
                    {user.email}
                </td>
                <td className="px-6 py-4">
                    {(user.role).split("_")[0]} {(user.role).split("_")[1]}
                </td>
                <td className="px-6 py-4">
                    <Link to={`/attendence/report/${user.id}`} className="font-medium text-fg-brand hover:underline"><button type="button" className="cursor-pointer rounded-3xl text-white bg-linear-to-br from-blue-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">Get report</button>
</Link>
                </td>
            </tr>
            ))}
        </tbody>
    </table>
</div>
   
</div>
</div>
</div>
</>


  )
}


export default Home