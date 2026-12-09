import React from 'react'

const StudentDetails = ({name,email,age,course}) => {
  return (
    <div className='text-arial-white bg-gray-200 border-2 border-blue-900 p-4 m-4'>
        <h2 className='text-sm font-bold text-blue-900'>Student Details</h2>
        <h3 className='text-xl font-bold text-blue-900'>{name}</h3>
        <p className='text-xl font-bold text-blue-900'>{email}</p>
        <p className='text-xl font-bold text-blue-900'>"Age" : {age}</p>
        <p className='text-xl font-bold text-blue-900'>"Course" : {course}</p>
    </div>
  )
}
// className=' text-arial-white bg-blue-900 border-2 border-black p-4 m-4'
export default StudentDetails