import React from 'react'
import { Bounce, ToastContainer } from 'react-toastify'

function Toaster() {
  return (
    <ToastContainer
    position="top-center"
    autoClose={3000}
    hideProgressBar={false}
    newestOnTop={false}
    closeOnClick={true}
    rtl={false}
    pauseOnFocusLoss
    draggable
    pauseOnHover
    theme="light"
    transition={Bounce}
    />
  )
}

export default Toaster