import React from 'react'

const AuthLayout = ({title, children}) => {
  return (
    <div className='d-flex justify-content-center align-items-center min-vh-100 vw-100'>
        <div className="card p-4 shadow" style={{ width: "350px" }} >
            <h4 className=" mb-4">{title}</h4>
            { children }
        </div>
    </div>
  )
}

export default AuthLayout