import React from 'react'
import { useNavigate } from 'react-router-dom';

function BackButton({ btnName }: { btnName: string }) {
    const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };
  return (
    <button onClick={handleGoBack} type="button" className=" m-2 cursor-pointer rounded-3xl text-white bg-gray-700 hover:bg-gray-900 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5">{btnName}</button>
  )
}


export default BackButton